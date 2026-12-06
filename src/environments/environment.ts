export const environment = {
  production: false,
  name: 'development',
  clientId: '13f9d129-96e3-4d32-9199-1786494d46ec',
  tenantId: '0ef5acdf-6f69-4f04-af24-fa0934009a75',
  authority:
    'https://login.microsoftonline.com/0ef5acdf-6f69-4f04-af24-fa0934009a75',
  baseUri: 'http://localhost:4200',
  loginRedirectUri: 'http://localhost:4200',
  postLogoutRedirectUrl: 'http://localhost:4200',
  // apiBaseUrl: 'http://localhost:5089',
  apiBaseUrl: 'https://api.alpacamundo.eu',
  cacheLifetime: 20000,
  storageUrls: {
    linkImagesUrl: 'https://alpacamundo.blob.core.windows.net/links/',
    staticPageImagesUrl: '',
    infopageImagesUrl:
      'https://alpacamundo.blob.core.windows.net/infopages-images/',
    alpacaImagesUrl: 'https://alpacamundo.blob.core.windows.net/alpaca-images/',
    alpacaMainImageUrl:
      'https://alpacamundo.blob.core.windows.net/alpaca-images/',
    alpacaPedigreeUrl:
      'https://alpacamundo.blob.core.windows.net/alpaca-pedigree/',
    alpacaFleeceResultsUrl:
      'https://alpacamundo.blob.core.windows.net/alpaca-fleeceresults/',
    showResultsUrl:
      'https://alpacamundo.blob.core.windows.net/alpacashow-results/',
    generalUrl: 'https://alpacamundo.blob.core.windows.net/files/',
  },
};