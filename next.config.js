/** @type {import('next').NextConfig} */
const nextConfig = {
	eslint: {
		ignoreDuringBuilds: true,
	},
	devIndicators: false,
	poweredByHeader: false,
	onDemandEntries: {
		maxInactiveAge: 5 * 60 * 1000,
		pagesBufferLength: 12,
	},
	images: {
		deviceSizes: [480, 640, 828, 1080, 1440, 1920],
		imageSizes: [128, 256, 384],
	},
	serverExternalPackages: ['mongoose'],
	outputFileTracingIncludes: {
		'/**': ['./data/portfolio.json', './data/site-memory.json', './data/.gitkeep'],
	},
	experimental: {
		staleTimes: {
			dynamic: 30,
			static: 300,
		},
	},
};

module.exports = nextConfig;
