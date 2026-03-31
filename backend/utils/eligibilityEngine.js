/**
 * Evaluates if a user is eligible for a given scheme based on its eligibility rules.
 * @param {Object} user 
 * @param {Object} scheme 
 * @returns {boolean}
 */
const evaluateEligibility = (user, scheme) => {
  if (!scheme.eligibilityRules) return true;

  const rules = scheme.eligibilityRules;
  let isEligible = true;

  // Age Check
  if (rules.minAge && user.age < rules.minAge) isEligible = false;
  if (rules.maxAge && user.age > rules.maxAge) isEligible = false;

  // Salary Check
  if (rules.maxSalary && user.salary > rules.maxSalary) isEligible = false;
  if (rules.minSalary && user.salary < rules.minSalary) isEligible = false;

  // Occupation Check
  if (rules.occupation) {
    if (Array.isArray(rules.occupation)) {
      if (!rules.occupation.includes(user.occupation)) isEligible = false;
    } else if (rules.occupation !== 'any' && rules.occupation !== user.occupation) {
      isEligible = false;
    }
  }

  // Category Check
  if (rules.category) {
      if (Array.isArray(rules.category)) {
          if (!rules.category.includes(user.category)) isEligible = false;
      } else if (rules.category !== 'any' && rules.category !== user.category) {
          isEligible = false;
      }
  }

  // State Check (Central applies to all)
  if (scheme.state !== 'central' && scheme.state.toLowerCase() !== user.state?.toLowerCase()) {
      isEligible = false;
  }

  // Gender Check
  if (rules.gender && rules.gender.toLowerCase() !== user.gender?.toLowerCase()) {
      isEligible = false;
  }

  return isEligible;
};

module.exports = { evaluateEligibility };
