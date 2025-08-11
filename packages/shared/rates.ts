export const averageRates: Record<string, { hourly: string; perLoad: string }> = {
  // TN Cities (Launch Focus)
  nashville: { hourly: '$100-140', perLoad: '$200-300' },
  memphis: { hourly: '$90-130', perLoad: '$180-280' },
  knoxville: { hourly: '$95-135', perLoad: '$190-290' },
  chattanooga: { hourly: '$92-132', perLoad: '$185-285' },

  // Nationwide (Major Cities, 2025 estimates from BLS/ZipRecruiter/IBISWorld reports)
  newyork: { hourly: '$120-160', perLoad: '$250-350' },
  losangeles: { hourly: '$110-150', perLoad: '$220-320' },
  chicago: { hourly: '$105-145', perLoad: '$210-310' },
  houston: { hourly: '$95-135', perLoad: '$190-290' },
  phoenix: { hourly: '$100-140', perLoad: '$200-300' },
  philadelphia: { hourly: '$115-155', perLoad: '$230-330' },
  sanantonio: { hourly: '$90-130', perLoad: '$180-280' },
  sandiego: { hourly: '$110-150', perLoad: '$220-320' },
  dallas: { hourly: '$100-140', perLoad: '$200-300' },
  sanjose: { hourly: '$125-165', perLoad: '$260-360' },
};
