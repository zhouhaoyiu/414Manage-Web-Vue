const path = require('node:path')
const webpack = require('webpack')
const { VueLoaderPlugin } = require('vue-loader')
const HtmlPlugin = require('html-webpack-plugin')
const CopyPlugin = require('copy-webpack-plugin')

module.exports = (_, argv) => {
  const base = '/'
  return {
    entry: './src/main.js',
    output: { path: path.resolve(__dirname, 'dist'), publicPath: base, filename: 'js/[name].[contenthash].js', clean: true },
    resolve: {
      alias: { '@': path.resolve(__dirname, 'src'), 'vue$': '@vue/compat' },
      extensions: ['.ts', '.js', '.vue', '.json']
    },
    module: {
      rules: [
        { test: /\.vue$/, loader: 'vue-loader', options: { compilerOptions: { compatConfig: { MODE: 2 } } } },
        { test: /\.css$/, use: ['style-loader', { loader: 'css-loader', options: { esModule: false } }] },
        { test: /\.less$/, use: ['style-loader', 'css-loader', 'less-loader'] },
        { test: /\.(png|jpe?g|gif|svg|webp|ico|woff2?|eot|ttf|otf|mp4|mp3|wav)$/i, type: 'asset/resource' }
      ]
    },
    plugins: [
      new VueLoaderPlugin(),
      new webpack.DefinePlugin({
        'process.env.BASE_URL': JSON.stringify(base),
        __VUE_OPTIONS_API__: true,
        __VUE_PROD_DEVTOOLS__: false,
        __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false
      }),
      new HtmlPlugin({ template: 'index.html', title: '414manage', templateParameters: { BASE_URL: base } }),
      new CopyPlugin({ patterns: [{ from: 'static', to: 'static', noErrorOnMissing: true }, { from: 'favicon.ico', noErrorOnMissing: true }] })
    ],
    devServer: { host: '127.0.0.1', port: 8082, historyApiFallback: true, static: false }
  }
}
