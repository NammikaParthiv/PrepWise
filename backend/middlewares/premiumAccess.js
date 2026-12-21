const requirePremium = (req, res, next) => {
  if (req.user?.role === "admin" || req.user?.isPremium) {
    return next();
  }

  return res.status(403).json({
    msg: "Detailed notes are available with PrepWise Premium.",
    code: "PREMIUM_REQUIRED",
  });
};

export default requirePremium;
