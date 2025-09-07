import { loadStripe } from '@stripe/stripe-js'

const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_your_key_here'

export const stripePromise = loadStripe(stripePublishableKey)

// Subscription tiers configuration
export const SUBSCRIPTION_TIERS = {
  FREE: {
    id: 'free',
    name: 'Free',
    price: 0,
    priceId: null,
    features: [
      'Up to 3 projects per month',
      'Basic layout optimization',
      'Standard support',
      'Export to PDF'
    ],
    limits: {
      projectsPerMonth: 3,
      fileUploadSize: 10, // MB
      aiOptimizations: 5
    }
  },
  PRO: {
    id: 'pro',
    name: 'Pro',
    price: 29,
    priceId: 'price_pro_monthly',
    features: [
      'Unlimited projects',
      'Advanced AI optimization',
      'Code compliance checking',
      'Priority support',
      'Export to multiple formats',
      '3D visualization',
      'Construction sequence planning'
    ],
    limits: {
      projectsPerMonth: -1, // unlimited
      fileUploadSize: 100, // MB
      aiOptimizations: -1 // unlimited
    }
  },
  ENTERPRISE: {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    priceId: 'price_enterprise_monthly',
    features: [
      'Everything in Pro',
      'Custom integrations',
      'Dedicated support',
      'Team collaboration',
      'API access',
      'Custom reporting',
      'SLA guarantee'
    ],
    limits: {
      projectsPerMonth: -1,
      fileUploadSize: 1000, // MB
      aiOptimizations: -1
    }
  }
}

// Helper functions for subscription management
export const createCheckoutSession = async (priceId, customerId = null) => {
  try {
    const response = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        priceId,
        customerId,
        successUrl: `${window.location.origin}/billing?success=true`,
        cancelUrl: `${window.location.origin}/billing?canceled=true`,
      }),
    })

    const session = await response.json()
    
    if (session.error) {
      throw new Error(session.error)
    }

    const stripe = await stripePromise
    const { error } = await stripe.redirectToCheckout({
      sessionId: session.id,
    })

    if (error) {
      throw error
    }
  } catch (error) {
    console.error('Error creating checkout session:', error)
    throw error
  }
}

export const createPortalSession = async (customerId) => {
  try {
    const response = await fetch('/api/create-portal-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        customerId,
        returnUrl: `${window.location.origin}/billing`,
      }),
    })

    const session = await response.json()
    
    if (session.error) {
      throw new Error(session.error)
    }

    window.location.href = session.url
  } catch (error) {
    console.error('Error creating portal session:', error)
    throw error
  }
}

export const getTierBySubscription = (subscriptionTier) => {
  return SUBSCRIPTION_TIERS[subscriptionTier?.toUpperCase()] || SUBSCRIPTION_TIERS.FREE
}

export const canUserPerformAction = (user, action) => {
  const tier = getTierBySubscription(user.subscriptionTier)
  
  switch (action) {
    case 'create_project':
      if (tier.limits.projectsPerMonth === -1) return true
      // In a real app, you'd check the user's monthly project count
      return user.monthlyProjectCount < tier.limits.projectsPerMonth
    
    case 'ai_optimization':
      if (tier.limits.aiOptimizations === -1) return true
      return user.monthlyAiOptimizations < tier.limits.aiOptimizations
    
    case 'upload_file':
      return (fileSize) => fileSize <= tier.limits.fileUploadSize * 1024 * 1024
    
    default:
      return true
  }
}
