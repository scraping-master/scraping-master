const path = require('path');
const Dotenv = require('dotenv-webpack');
const WebpackObfuscator = require('webpack-obfuscator');

module.exports = {
  entry: './browser.js',

  output: {
    filename: 'browser.js',
    path: path.resolve(__dirname, 'dist'),
    libraryTarget: 'commonjs2'
  },

  mode: 'production',

  target: 'node',

  plugins: [
    new WebpackObfuscator({
      rotateStringArray: true,
      stringArray: true,
      stringArrayThreshold: 0.75,
      stringArrayEncoding: ['base64'],
      deadCodeInjection: true, 
      deadCodeInjectionThreshold: 0.4,
      debugProtection: false, 
      debugProtectionInterval: 0,
      disableConsoleOutput: false, 
      selfDefending: true,
    }, [])
  ],

  externals: {
    'puppeteer': 'commonjs puppeteer',
    'ws': 'commonjs ws'
  },

  performance: {
    hints: false
  }
};
