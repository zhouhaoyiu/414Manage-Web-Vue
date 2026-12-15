# 414manage

> manage north6414

## Build Setup

``` bash
# install dependencies
pnpm install --frozen-lockfile

# serve with hot reload at localhost:8082
pnpm dev

# build for production with minification
pnpm build

# run unit tests
pnpm unit

# run e2e tests
pnpm e2e

# run all tests
pnpm test
```

For a detailed explanation on how things work, check out the [guide](http://vuejs-templates.github.io/webpack/) and [docs for vue-loader](http://vuejs.github.io/vue-loader).

## Browser checks

Run `pnpm test:e2e` with Chrome installed, or run `pnpm exec playwright install chromium` first. The check renders the production bundle offline. It does not require a live API or submit credentials. The original starter fixtures under `test` or `tests` refer to the default Vue welcome page and are retained for reference.
