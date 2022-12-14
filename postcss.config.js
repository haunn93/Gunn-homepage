module.exports = () => ({
  plugins: {
    "postcss-preset-env": {
      features: {
        "custom-properties": {
          warnings: false,
        },
        "custom-media-queries": {
          importFrom: "open-props/media",
        },
      },
      stage: 0,
    },
  },
});
