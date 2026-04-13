const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  mode: "development",
  devServer: {
    port: 3000,
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        loader: "babel-loader",
        exclude: /node_modules/,
      },
    ],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: "shell",
      remotes: {
        inbox: "inbox@http://localhost:3001/remoteEntry.js",
        compose: "compose@http://localhost:3002/remoteEntry.js",
        contacts: "contacts@http://localhost:3003/remoteEntry.js",
        dashboard: "dashboard@http://localhost:3004/remoteEntry.js",
        settings: "settings@http://localhost:3005/remoteEntry.js",
      },
      shared: {
        react: { singleton: true },
        "react-dom": { singleton: true },
      },
    }),
    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
  ],
};
