import React, { useState, useEffect } from 'react'
import { 
  CreditCard, 
  Check, 
  Star, 
  Calendar, 
  DollarSign, 
  Download,
  AlertCircle,
  ExternalLink,
  Crown,
  Zap
} from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import { SUBSCRIPTION_TIERS, createCheckoutSession, createPortalSession, getTierBySubscription } from '../lib/stripe'
import toast from 'react-hot-toast'

const Billing = () => {
  const { user } = useUser()
  const [loading, setLoading] = useState(false)
  const [billingHistory, setBillingHistory] = useState([
    {
      id: 'inv_001',
      date: '2024-01-15',
      amount: 29.00,
      status: 'paid',
      description: 'Pro Plan - Monthly',
      downloadUrl: '#'
    },
    {
      id: 'inv_002',
      date: '2023-12-15',
      amount: 29.00,
      status: 'paid',
      description: 'Pro Plan - Monthly',
      downloadUrl: '#'
    },
    {
      id: 'inv_003',
      date: '2023-11-15',
      amount: 29.00,
      status: 'paid',
      description: 'Pro Plan - Monthly',
      downloadUrl: '#'
    }
  ])

  const currentTier = getTierBySubscription(user.subscriptionTier)
  const [selectedPlan, setSelectedPlan] = useState(currentTier.id)

  const handleUpgrade = async (priceId) => {
    setLoading(true)
    try {
      await createCheckoutSession(priceId, user.stripeCustomerId)
    } catch (error) {
      toast.error('Failed to start checkout process')
      console.error('Checkout error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleManageBilling = async () => {
    setLoading(true)
    try {
      await createPortalSession(user.stripeCustomerId)
    } catch (error) {
      toast.error('Failed to open billing portal')
      console.error('Portal error:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid': return 'text-green-400 bg-green-400/10'
      case 'pending': return 'text-yellow-400 bg-yellow-400/10'
      case 'failed': return 'text-red-400 bg-red-400/10'
      default: return 'text-slate-400 bg-slate-400/10'
    }
  }

  const PlanCard = ({ tier, isCurrentPlan, isPopular }) => (
    <div className={`relative card border-2 transition-all duration-200 ${
      isCurrentPlan 
        ? 'border-primary-500 bg-primary-500/5' 
        : isPopular
        ? 'border-accent-500 bg-accent-500/5'
        : 'border-slate-700 bg-slate-800 hover:border-slate-600'
    }`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <div className="bg-accent-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
            <Star className="w-3 h-3" />
            <span>Most Popular</span>
          </div>
        </div>
      )}
      
      {isCurrentPlan && (
        <div className="absolute -top-3 right-4">
          <div className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
            <Crown className="w-3 h-3" />
            <span>Current Plan</span>
          </div>
        </div>
      )}

      <div className="p-6">
        <div className="text-center mb-6">
          <h3 className="text-xl font-semibold text-white mb-2">{tier.name}</h3>
          <div className="mb-4">
            {typeof tier.price === 'number' ? (
              <div>
                <span className="text-3xl font-bold text-white">${tier.price}</span>
                <span className="text-slate-400">/month</span>
              </div>
            ) : (
              <div className="text-2xl font-bold text-white">{tier.price}</div>
            )}
          </div>
        </div>

        <ul className="space-y-3 mb-8">
          {tier.features.map((feature, index) => (
            <li key={index} className="flex items-start space-x-3">
              <Check className="w-5 h-5 text-accent-400 flex-shrink-0 mt-0.5" />
              <span className="text-slate-300 text-sm">{feature}</span>
            </li>
          ))}
        </ul>

        <div className="space-y-3">
          {isCurrentPlan ? (
            <button
              onClick={handleManageBilling}
              disabled={loading}
              className="w-full btn-secondary border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              Manage Billing
            </button>
          ) : tier.priceId ? (
            <button
              onClick={() => handleUpgrade(tier.priceId)}
              disabled={loading}
              className={`w-full btn-primary ${
                isPopular 
                  ? 'bg-accent-600 hover:bg-accent-700' 
                  : 'bg-primary-600 hover:bg-primary-700'
              }`}
            >
              {loading ? 'Processing...' : `Upgrade to ${tier.name}`}
            </button>
          ) : (
            <button
              className="w-full btn-secondary border-slate-600 text-slate-300"
              onClick={() => toast.info('Contact sales for enterprise pricing')}
            >
              Contact Sales
            </button>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Billing & Subscription</h1>
          <p className="text-slate-400 mt-1">Manage your subscription and billing information</p>
        </div>
        <button
          onClick={handleManageBilling}
          disabled={loading}
          className="btn-secondary border-slate-600 text-slate-300 hover:bg-slate-700 flex items-center space-x-2"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Billing Portal</span>
        </button>
      </div>

      {/* Current Plan Status */}
      <div className="card bg-slate-800 border-slate-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">Current Plan</h2>
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${
            currentTier.id === 'free' 
              ? 'bg-slate-600 text-slate-300'
              : currentTier.id === 'pro'
              ? 'bg-primary-600 text-white'
              : 'bg-accent-600 text-white'
          }`}>
            {currentTier.name}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-slate-400 text-sm">Monthly Cost</div>
              <div className="text-white font-semibold">
                {typeof currentTier.price === 'number' ? `$${currentTier.price}` : currentTier.price}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent-600 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-slate-400 text-sm">Next Billing</div>
              <div className="text-white font-semibold">
                {currentTier.id === 'free' ? 'N/A' : 'Feb 15, 2024'}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-yellow-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-slate-400 text-sm">Projects This Month</div>
              <div className="text-white font-semibold">
                {currentTier.limits.projectsPerMonth === -1 ? 'Unlimited' : `${user.monthlyProjectCount || 0}/${currentTier.limits.projectsPerMonth}`}
              </div>
            </div>
          </div>
        </div>

        {currentTier.id === 'free' && (
          <div className="mt-6 p-4 bg-primary-500/10 border border-primary-500/20 rounded-lg">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-primary-400 font-medium">Upgrade to unlock more features</div>
                <div className="text-slate-300 text-sm mt-1">
                  Get unlimited projects, advanced AI optimization, and priority support with our Pro plan.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Subscription Plans */}
      <div>
        <h2 className="text-2xl font-semibold text-white mb-6">Choose Your Plan</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.values(SUBSCRIPTION_TIERS).map((tier) => (
            <PlanCard
              key={tier.id}
              tier={tier}
              isCurrentPlan={tier.id === currentTier.id}
              isPopular={tier.id === 'pro'}
            />
          ))}
        </div>
      </div>

      {/* Usage Statistics */}
      <div className="card bg-slate-800 border-slate-700 p-6">
        <h2 className="text-xl font-semibold text-white mb-6">Usage This Month</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-400">Projects Created</span>
              <span className="text-white font-medium">
                {user.monthlyProjectCount || 0}
                {currentTier.limits.projectsPerMonth !== -1 && ` / ${currentTier.limits.projectsPerMonth}`}
              </span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div 
                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: currentTier.limits.projectsPerMonth === -1 
                    ? '20%' 
                    : `${Math.min(((user.monthlyProjectCount || 0) / currentTier.limits.projectsPerMonth) * 100, 100)}%` 
                }}
              ></div>
            </div>
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-400">AI Optimizations</span>
              <span className="text-white font-medium">
                {user.monthlyAiOptimizations || 0}
                {currentTier.limits.aiOptimizations !== -1 && ` / ${currentTier.limits.aiOptimizations}`}
              </span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div 
                className="bg-accent-600 h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: currentTier.limits.aiOptimizations === -1 
                    ? '30%' 
                    : `${Math.min(((user.monthlyAiOptimizations || 0) / currentTier.limits.aiOptimizations) * 100, 100)}%` 
                }}
              ></div>
            </div>
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-400">Storage Used</span>
              <span className="text-white font-medium">2.3 GB / {currentTier.limits.fileUploadSize} MB per file</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div className="bg-yellow-600 h-2 rounded-full transition-all duration-300" style={{ width: '45%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Billing History */}
      <div className="card bg-slate-800 border-slate-700 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Billing History</h2>
          <button
            onClick={handleManageBilling}
            className="text-primary-400 hover:text-primary-300 text-sm font-medium flex items-center space-x-1"
          >
            <span>View All</span>
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
        
        {billingHistory.length === 0 ? (
          <div className="text-center py-8">
            <DollarSign className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <div className="text-slate-400">No billing history available</div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left text-slate-400 font-medium py-3">Date</th>
                  <th className="text-left text-slate-400 font-medium py-3">Description</th>
                  <th className="text-left text-slate-400 font-medium py-3">Amount</th>
                  <th className="text-left text-slate-400 font-medium py-3">Status</th>
                  <th className="text-left text-slate-400 font-medium py-3">Invoice</th>
                </tr>
              </thead>
              <tbody>
                {billingHistory.map((invoice) => (
                  <tr key={invoice.id} className="border-b border-slate-700/50">
                    <td className="py-4 text-white">{formatDate(invoice.date)}</td>
                    <td className="py-4 text-slate-300">{invoice.description}</td>
                    <td className="py-4 text-white font-medium">${invoice.amount.toFixed(2)}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}>
                        {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-4">
                      <button
                        onClick={() => window.open(invoice.downloadUrl, '_blank')}
                        className="text-primary-400 hover:text-primary-300 flex items-center space-x-1"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Billing
