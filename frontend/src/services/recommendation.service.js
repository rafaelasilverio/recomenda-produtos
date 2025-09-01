// getRecommendations.js

const validateProductsWithPreferencesAndFeatures = (product, formData) => {
  let hasMatchingPreference = true;
  let hasMatchingFeature = true;

  if (formData.selectedPreferences && formData.selectedPreferences.length > 0) {
    hasMatchingPreference = product.preferences.some((pref) =>
      formData.selectedPreferences.includes(pref)
    );
  }

  if (formData.selectedFeatures && formData.selectedFeatures.length > 0) {
    hasMatchingFeature = product.features.some((feat) =>
      formData.selectedFeatures.includes(feat)
    );
  }

  return hasMatchingPreference && hasMatchingFeature;
};

const getRecommendations = (
  formData = {
    selectedPreferences: [],
    selectedFeatures: [],
    selectedRecommendationType: '',
  },
  products = [
    {
      id: '',
      name: '',
      category: '',
      preferences: [],
      features: [],
    },
  ]
) => {
  const filteredProducts = products.filter((product) => {
    return validateProductsWithPreferencesAndFeatures(product, formData);
  });

  if (formData.selectedRecommendationType === 'MultipleProducts') {
    return filteredProducts;
  }

  if (formData.selectedRecommendationType === 'SingleProduct') {
    if (filteredProducts.length === 0) return [];
    return [filteredProducts[filteredProducts.length - 1]];
  }

  return filteredProducts;
};

export default { getRecommendations };
