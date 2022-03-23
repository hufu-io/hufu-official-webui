const webpack = require("webpack");
const path = require("path");
const UglifyJSPlugin = require("uglifyjs-webpack-plugin");

module.exports = {
  entry: {
    index: path.resolve(__dirname, "src/index.js"),
  },

  mode: "development",
  devServer: {
    historyApiFallback: true,
    contentBase: path.join(__dirname, "src/"),
    quiet: false, //控制台中不输出打包的信息
    noInfo: false,
    hot: true,
    inline: true,
    lazy: false,
    progress: true, //显示打包的进度
    watchOptions: {
      aggregateTimeout: 300,
    },
    port: "8088",
  },
};
