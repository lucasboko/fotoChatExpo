module.exports = function(api) {
  api.cache(false);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'babel-plugin-root-import',
        {
          rootPathSuffix: 'src/ui',
          rootPathPrefix: '~'
        }
      ]
    ],
    // compilerOptions: {
    //   "baseUrl": "./src", // all paths are relative to the baseUrl
    //   "paths": {
    //     "~/*": ["*"] // resolve any `~/foo/bar` to `<baseUrl>/foo/bar`
    //   }
    // },
  };
};
