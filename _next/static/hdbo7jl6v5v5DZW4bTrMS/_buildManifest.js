self.__BUILD_MANIFEST = {
  "__rewrites": {
    "afterFiles": [],
    "beforeFiles": [
      {
        "source": "/gh/ziko-freedom/zk-static@web-v0.1.0-rc.27/_next/:path+",
        "destination": "/_next/:path+"
      },
      {
        "source": "/",
        "destination": "/fa"
      },
      {
        "source": "/:path((?!en(?:/|$)|fa(?:/|$)|_next/|api/|.*\\.[A-Za-z0-9]+$).+)",
        "destination": "/fa/:path"
      }
    ],
    "fallback": []
  },
  "sortedPages": [
    "/_app",
    "/_error"
  ]
};self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()