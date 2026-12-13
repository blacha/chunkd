# Changelog

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @chunkd/fs bumped from 11.0.0 to 11.0.1
    * @chunkd/source-aws bumped from 11.0.0 to 11.0.1

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @chunkd/fs bumped from 11.0.1 to 11.0.2

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @chunkd/fs bumped from 11.1.0 to 11.2.0

### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @chunkd/source-aws bumped from 11.0.2 to 11.0.3

## [11.6.5](https://github.com/blacha/chunkd/compare/fs-aws-v11.6.4...fs-aws-v11.6.5) (2026-12-13)


### Bug Fixes

* **fs-aws:** build file info without spreading as it drops the non-enumerable $response ([#1749](https://github.com/blacha/chunkd/issues/1749)) ([d04feec](https://github.com/blacha/chunkd/commit/d04feec8668758f74fccde6b9731257123ea0451))

## [11.6.4](https://github.com/blacha/chunkd/compare/fs-aws-v11.6.3...fs-aws-v11.6.4) (2026-11-15)


### Bug Fixes

* **fs-aws:** forward body stream errors in readStream ([#1743](https://github.com/blacha/chunkd/issues/1743)) ([36534fd](https://github.com/blacha/chunkd/commit/36534fd7068daf6e347d722149c4233cfeb66aec))

## [11.6.3](https://github.com/blacha/chunkd/compare/fs-aws-v11.6.2...fs-aws-v11.6.3) (2026-10-23)


### Bug Fixes

* evict rejected promises from cache ([#1740](https://github.com/blacha/chunkd/issues/1740)) ([f9df7db](https://github.com/blacha/chunkd/commit/f9df7db1a0aca31a4dd8aa1bd44a94f3ea25fb5d)), closes [#1733](https://github.com/blacha/chunkd/issues/1733)
* s3 enocdes spaces as "+" but URL expects "%20" ([#1738](https://github.com/blacha/chunkd/issues/1738)) ([59573c8](https://github.com/blacha/chunkd/commit/59573c8cbd3c376ad08ca24f5763698efabb396c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @chunkd/fs bumped from 11.5.2 to 11.5.3
    * @chunkd/source-aws bumped from 11.2.1 to 11.2.2

## [11.6.2](https://github.com/blacha/chunkd/compare/fs-aws-v11.6.1...fs-aws-v11.6.2) (2026-05-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @chunkd/fs bumped from 11.5.1 to 11.5.2
    * @chunkd/source-aws bumped from 11.2.0 to 11.2.1

## [11.6.1](https://github.com/blacha/chunkd/compare/fs-aws-v11.6.0...fs-aws-v11.6.1) (2026-04-08)


### Bug Fixes

* do not use .size for hash stream ([fb17cc5](https://github.com/blacha/chunkd/commit/fb17cc5d05bd6bde58c7aa62e4be249e0d436e95))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @chunkd/fs bumped from 11.5.0 to 11.5.1

## [11.6.0](https://github.com/blacha/chunkd/compare/fs-aws-v11.5.0...fs-aws-v11.6.0) (2026-03-26)


### Features

* distribute source with declaration maps ([#1672](https://github.com/blacha/chunkd/issues/1672)) ([ae54773](https://github.com/blacha/chunkd/commit/ae54773d6bed66d7b560edb56c56072dae105fc9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @chunkd/fs bumped from 11.4.0 to 11.5.0
    * @chunkd/source-aws bumped from 11.1.0 to 11.2.0

## [11.5.0](https://github.com/blacha/chunkd/compare/fs-aws-v11.4.2...fs-aws-v11.5.0) (2026-03-21)


### Features

* **fs:** support providing credentials for both read and read-write ([#1319](https://github.com/blacha/chunkd/issues/1319)) ([1307d99](https://github.com/blacha/chunkd/commit/1307d99d51ee8e5c681e7376922c5e70724f6022))
* support more write options ([#1661](https://github.com/blacha/chunkd/issues/1661)) ([bba1d3c](https://github.com/blacha/chunkd/commit/bba1d3c4b7a03ba3b9d21c22462ac78f726f0bce))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @chunkd/fs bumped from 11.3.2 to 11.4.0
    * @chunkd/source-aws bumped from 11.0.5 to 11.1.0

## [11.4.2](https://github.com/blacha/chunkd/compare/fs-aws-v11.4.1...fs-aws-v11.4.2) (2026-02-21)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @chunkd/fs bumped from 11.3.1 to 11.3.2
    * @chunkd/source-aws bumped from 11.0.4 to 11.0.5

## [11.4.1](https://github.com/blacha/chunkd/compare/fs-aws-v11.4.0...fs-aws-v11.4.1) (2026-01-29)


### Bug Fixes

* properly encode urls that are returned from s3 listing ([5608c68](https://github.com/blacha/chunkd/commit/5608c68d510b58665710c7a4bb3f374395333090))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @chunkd/fs bumped from 11.3.0 to 11.3.1

## [11.4.0](https://github.com/blacha/chunkd/compare/fs-aws-v11.3.0...fs-aws-v11.4.0) (2025-07-16)


### Features

* expose raw response object from .head and .details ([#1582](https://github.com/blacha/chunkd/issues/1582)) ([e02b7a8](https://github.com/blacha/chunkd/commit/e02b7a81dfa3509c54e0c46314dca9bbb672c040))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @chunkd/fs bumped from 11.2.0 to 11.3.0

## [11.3.0](https://github.com/blacha/chunkd/compare/fs-aws-v11.2.2...fs-aws-v11.3.0) (2024-11-03)


### Features

* **fs-aws:** add callback when credentials are dynamically loaded ([29a1e3c](https://github.com/blacha/chunkd/commit/29a1e3c94cdb6d7a636c80c72a87b9f4cc6a127c))
* **fs-aws:** add credential config for public and requester pays ([#1409](https://github.com/blacha/chunkd/issues/1409)) ([0386b61](https://github.com/blacha/chunkd/commit/0386b61e0e0fc36fefd1712f12561e723b47f6f5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @chunkd/source-aws bumped from 11.0.3 to 11.0.4

## [11.2.0](https://github.com/blacha/chunkd/compare/fs-aws-v11.1.0...fs-aws-v11.2.0) (2023-09-07)


### Features

* **fs-aws:** only write test a bucket once, not once per file ([3086b1a](https://github.com/blacha/chunkd/commit/3086b1ad0b6842013024db07c3f94d4d2a112ce4))


### Bug Fixes

* **fs-aws:** AwsS3CredentialProvider is not abstract ([b3cc7f5](https://github.com/blacha/chunkd/commit/b3cc7f526ec8fe396f99ce795ee150bb1390bb58))
* **fs-aws:** correct typing for credentials ([586cccd](https://github.com/blacha/chunkd/commit/586cccd96f330893ef52b7b833b691d53b2c5d54))

## [11.1.0](https://github.com/blacha/chunkd/compare/fs-aws-v11.0.2...fs-aws-v11.1.0) (2023-08-23)


### Features

* **fs:** use "url" over "path" for url locations ([8b072bd](https://github.com/blacha/chunkd/commit/8b072bd21b70f6ba30b39d245f1f11b1a49021b5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @chunkd/fs bumped from 11.0.2 to 11.1.0
    * @chunkd/source-aws bumped from 11.0.1 to 11.0.2

## [11.0.0](https://github.com/blacha/chunkd/compare/fs-aws-v10.0.9...fs-aws-v11.0.0) (2023-07-20)


### ⚠ BREAKING CHANGES

* simplify source into fetching bytes and metadata ([#1041](https://github.com/blacha/chunkd/issues/1041))

### Features

* simplify source into fetching bytes and metadata ([#1041](https://github.com/blacha/chunkd/issues/1041)) ([3cc9c01](https://github.com/blacha/chunkd/commit/3cc9c0193ebb6b8c704e977f7552544c840e65dd))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @chunkd/fs bumped from * to 11.0.0
    * @chunkd/source-aws bumped from * to 11.0.0
