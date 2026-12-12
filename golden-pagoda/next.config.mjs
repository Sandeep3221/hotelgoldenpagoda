export default {
  async rewrites() {
    return [
      {source:'/index.html',destination:'/'},
      ...['about','rooms','explore','contact','live-conditions'].map(page=>({source:'/'+page+'.html',destination:'/'+page})),
      {source:'/rooms/:slug.html',destination:'/rooms/:slug'},
      {source:'/explore/:slug.html',destination:'/explore/:slug'},
    ];
  },
};
