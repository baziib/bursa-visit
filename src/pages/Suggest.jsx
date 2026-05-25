import { useState } from 'react'
import { CATEGORY_KEYS } from '../data/categories'
import { CAT_META } from '../data/categories'

export default function Suggest({ lang, t }) {
  const [formData, setFormData] = useState({
    name: '',
    category: 'historical',
    description: '',
    email: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Le nom est requis'
    if (!formData.category) newErrors.category = 'Veuillez sélectionner une catégorie'
    if (!formData.description.trim()) newErrors.description = 'La description est requise'
    if (formData.description.trim().length < 20) newErrors.description = 'Minimum 20 caractères'
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email invalide'
    }
    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validateForm()
    
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true)
      setFormData({ name: '', category: 'historical', description: '', email: '' })
      setTimeout(() => setSubmitted(false), 5000)
    } else {
      setErrors(newErrors)
    }
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#1B3A2D] mb-3">
            {t('suggestTitle')}
          </h1>
          <p className="text-lg text-gray-600">
            {t('suggestSubtitle')}
          </p>
        </div>

        {/* Success Message */}
        {submitted && (
          <div className="mb-8 bg-green-50 border-2 border-green-500 rounded-xl p-6 text-center">
            <p className="text-green-700 font-semibold text-lg">
              ✅ {t('suggestThanks')}
            </p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8 space-y-8">
          {/* Place Name */}
          <div>
            <label htmlFor="place-name" className="block text-sm font-bold text-[#1B3A2D] mb-3">
              {t('suggestName')} *
            </label>
            <input
              id="place-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ex: Mosquée Verte..."
              className={`w-full px-4 py-3 rounded-lg border-2 transition-colors focus:outline-none ${
                errors.name
                  ? 'border-red-500 focus:border-red-600'
                  : 'border-gray-300 focus:border-[#C9A600]'
              }`}
            />
            {errors.name && <p className="text-red-500 text-sm mt-2">{errors.name}</p>}
          </div>

          {/* Category */}
          <div>
            <label htmlFor="place-category" className="block text-sm font-bold text-[#1B3A2D] mb-3">
              {t('suggestCategory')} *
            </label>
            <select
              id="place-category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border-2 transition-colors focus:outline-none ${
                errors.category
                  ? 'border-red-500'
                  : 'border-gray-300 focus:border-[#C9A600]'
              }`}
            >
              {CATEGORY_KEYS.map(cat => (
                <option key={cat} value={cat}>
                  {CAT_META[cat].icon} {CAT_META[cat][lang] || CAT_META[cat].tr}
                </option>
              ))}
            </select>
            {errors.category && <p className="text-red-500 text-sm mt-2">{errors.category}</p>}
          </div>

          {/* Description */}
          <div>
            <label htmlFor="place-description" className="block text-sm font-bold text-[#1B3A2D] mb-3">
              {t('suggestDescription')} * (min. 20 caractères)
            </label>
            <textarea
              id="place-description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Décrivez ce lieu spécial... (histoire, attractions, conseils de visite...)"
              rows="5"
              className={`w-full px-4 py-3 rounded-lg border-2 transition-colors focus:outline-none resize-none ${
                errors.description
                  ? 'border-red-500 focus:border-red-600'
                  : 'border-gray-300 focus:border-[#C9A600]'
              }`}
            />
            <p className="text-xs text-gray-500 mt-2">{formData.description.length} caractères</p>
            {errors.description && <p className="text-red-500 text-sm mt-2">{errors.description}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="place-email" className="block text-sm font-bold text-[#1B3A2D] mb-3">
              {t('suggestEmail')} (optionnel)
            </label>
            <input
              id="place-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="votre.email@exemple.com"
              className={`w-full px-4 py-3 rounded-lg border-2 transition-colors focus:outline-none ${
                errors.email
                  ? 'border-red-500 focus:border-red-600'
                  : 'border-gray-300 focus:border-[#C9A600]'
              }`}
            />
            {errors.email && <p className="text-red-500 text-sm mt-2">{errors.email}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#C9A600] hover:bg-[#E0BC00] text-[#1B3A2D] font-bold py-4 rounded-lg transition-all hover:shadow-lg transform hover:scale-105"
          >
            {t('suggestSubmit')} →
          </button>
        </form>

        {/* Info Box */}
        <div className="mt-12 bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6">
          <p className="text-blue-900 font-semibold mb-2">💡 Conseil</p>
          <p className="text-blue-800 text-sm">
            Vos suggestions nous aident à améliorer ce guide. Décrivez le lieu en détail : son histoire, ce qui le rend spécial, les meilleures heures pour le visiter, et tout conseil utile.
          </p>
        </div>
      </div>
    </div>
  )
}
