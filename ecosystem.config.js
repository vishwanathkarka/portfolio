module.exports = {
  apps: [
    {
      name: "vishwa-portfolio",
      cwd: "/var/www/vishwa/portfolio",
      script: "npm",
      args: "start",
      env: {
        NODE_ENV: "production",
        PORT: 3002,
      },
    },
  ],
};
