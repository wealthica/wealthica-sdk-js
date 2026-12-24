# Changelog

All notable changes to the Wealthica Connect SDK across versions will be documented in this file.

## [0.1.0]
- **Breaking for TypeScript:** `Provider`, `Institution`, `Transactions` and `BalanceHistory` now declare the fields the API returns. The types change nothing at runtime, but code that uses the old ones may stop compiling:
  - Fields the API doesn't return are removed, for example a provider's `display_name` and `auth_type`, an institution's `provider` and `balances`, a transaction's `transaction_type` and `fees`, or a history entry's `id` (use `_id`). Their value was always `undefined`
  - The `amount` of a transaction's `parts` is a number, and the `date` of a history entry is a string
  - Fields that can be missing are optional, for example a provider's `name` or a history entry's `investment`. Fields that can be `null` are typed that way, for example a transaction's `fee` or a history entry's `value`. Strict code has to check both first
  - Fields that are always returned are required, for example a provider's `type` and `outage`. Typed mocks of these responses need them
- TypeScript: `providers.getList()` accepts the `unpublished` filter, for example `getList({ unpublished: false })` to leave out unpublished providers. It already worked at runtime
- Security: bundled follow-redirects 1.16.0 -> 1.16.1 (Node build) and pbkdf2 3.1.6 -> 3.1.7 (browser builds)

## [0.0.22] - 2026-10-01
- Security: bundled axios 1.14.0 -> 1.20.0 (fixes SSRF via `no_proxy`, header-injection and proxy-cleartext advisories). Node build: HTTPS requests through an env-configured HTTP proxy now use CONNECT tunnelling (axios >= 1.16.1)
- Build toolchain upgraded within current majors; `copy-webpack-plugin` 12 -> 14, `terser-webpack-plugin` pinned as an explicit devDependency with `ecma: 2015` so the minified bundle keeps its ES level

## [0.0.21] - 2026-04-03
- Add `disabledProviders` option to `connect()` and `getConnectData()` for excluding specific providers from the list
- Upgrade dependencies (Babel, webpack, Jest, ESLint, and others)
- Require Node.js >= 22

## [0.0.20] - 2026-04-01
- Add `verifyMfa()` method and `connectionRoute` option for Verify Now widget support

## [0.0.19]
- Add support for `quick_retry` feature flag to enable quick retry option on temporary connection failures
- Add TypeScript definitions for `theme`, `providersPerLine`, `features`, and `webhookURI` in ConnectDataOptions
- Update example app to allow customizing default username & options via .env file

## [0.0.18]
- Add support `webhookURI` param in `user.getConnectData()` and `user.connect()` method, for setting specific webhook URI for the connection

## [0.0.17]
- Fix missed onError on closing widget

## [0.0.16]
- Pass provider (`institution.type`) on success connection in additional `data` object, ex. `onConnection(institution, data)`

## [0.0.15]
- Fix support for origin in connect() method

## [0.0.14]
- Use local build in basic example

## [0.0.12]
- Fix history.getList() method

## [0.0.11]
- Fix passing params to transactions.getList()
- Use institutions instead of institutionId for transactions.getList()
- institutionId for transactions.getList() is deprecated now and will be removed in future releases
- Add positions.getList() method

## [0.0.10]
- Update basic example dependencies

## [0.0.9]
- Add support for providerGroups parameter in connect, reconnect and getConnectData methods, with default value ['core'] and available params ['core', 'thirdparty']

## [0.0.8]
- Update basic example

## [0.0.7]
- Add support of connectionType: 'GET' for connect and reconnect methods for local development

## v0.0.6
- React Native Example

[Unreleased]: https://github.com/wealthica/wealthica-sdk-js/compare/v0.0.10...HEAD
[0.0.9]: https://github.com/wealthica/wealthica-sdk-js/compare/v0.0.10...v0.0.9
[0.0.9]: https://github.com/wealthica/wealthica-sdk-js/compare/v0.0.9...v0.0.8
[0.0.8]: https://github.com/wealthica/wealthica-sdk-js/compare/v0.0.8...v0.0.7
[0.0.7]: https://github.com/wealthica/wealthica-sdk-js/compare/v0.0.7...v0.0.6
[0.0.6]: https://github.com/wealthica/wealthica-sdk-js/compare/v0.0.6...v0.0.5
