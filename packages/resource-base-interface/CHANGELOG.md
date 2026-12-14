# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.10.12](https://github.com/restorecommerce/resource-base-interface/compare/%40restorecommerce%2Fresource-base-interface%401.10.11...%40restorecommerce%2Fresource-base-interface%401.10.12) (2026-12-14)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.10.11](https://github.com/restorecommerce/resource-base-interface/compare/%40restorecommerce%2Fresource-base-interface%401.10.10...%40restorecommerce%2Fresource-base-interface%401.10.11) (2026-11-13)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.10.10](https://github.com/restorecommerce/resource-base-interface/compare/%40restorecommerce%2Fresource-base-interface%401.10.9...%40restorecommerce%2Fresource-base-interface%401.10.10) (2026-11-05)

### Bug Fixes

* **acs-client:** save delete of probs ([0603afe](https://github.com/restorecommerce/resource-base-interface/commit/0603afebea8b679be024095b61eb5bb4c2d4916a))

## [1.10.9](https://github.com/restorecommerce/resource-base-interface/compare/%40restorecommerce%2Fresource-base-interface%401.10.8...%40restorecommerce%2Fresource-base-interface%401.10.9) (2026-11-03)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.10.8](https://github.com/restorecommerce/resource-base-interface/compare/%40restorecommerce%2Fresource-base-interface%401.10.7...%40restorecommerce%2Fresource-base-interface%401.10.8) (2026-11-02)

### Bug Fixes

* **chassis:** missung custom query should be logged by name ([815f747](https://github.com/restorecommerce/resource-base-interface/commit/815f747c6cf7d5bc69fd19dd7e1066305c1bca2c))

## [1.10.7](https://github.com/restorecommerce/resource-base-interface/compare/%40restorecommerce%2Fresource-base-interface%401.10.6...%40restorecommerce%2Fresource-base-interface%401.10.7) (2026-10-20)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.10.6](https://github.com/restorecommerce/resource-base-interface/compare/%40restorecommerce%2Fresource-base-interface%401.10.5...%40restorecommerce%2Fresource-base-interface%401.10.6) (2026-10-12)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.10.5](https://github.com/restorecommerce/resource-base-interface/compare/%40restorecommerce%2Fresource-base-interface%401.10.4...%40restorecommerce%2Fresource-base-interface%401.10.5) (2026-10-09)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.10.4](https://github.com/restorecommerce/resource-base-interface/compare/%40restorecommerce%2Fresource-base-interface%401.10.3...%40restorecommerce%2Fresource-base-interface%401.10.4) (2026-09-29)

### Reverts

* Revert "chore(release): publish" ([9448862](https://github.com/restorecommerce/resource-base-interface/commit/9448862f5937a8181ea7c0904445452ef5a426c5))

## [1.10.3](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.10.2...@restorecommerce/resource-base-interface@1.10.3) (2026-08-05)

### Bug Fixes

* **deps:** avoid flexible dependencies ([c2504b9](https://github.com/restorecommerce/resource-base-interface/commit/c2504b91ad0022c1bacd398d02fefdcdbec10865))
* ignore malformed/empty filter entries that carry no nested filters ([#200](https://github.com/restorecommerce/resource-base-interface/issues/200)) ([067b68d](https://github.com/restorecommerce/resource-base-interface/commit/067b68dc37d02551ca63c0b6b7db5bb692bfb245))

## [1.10.2](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.10.1...@restorecommerce/resource-base-interface@1.10.2) (2026-07-03)

### Bug Fixes

* **deps:** downgrade vite@7 due to breaking support of decorators in vitest ([183701d](https://github.com/restorecommerce/resource-base-interface/commit/183701d5927d39ffda75f33f0dc162e1f3490183))
* fix serialization error when collection is deleted ([0da7cba](https://github.com/restorecommerce/resource-base-interface/commit/0da7cbae0560725db9c0e9f720bc083b853cb555))
* **lint:** fix new strict lint errors ([c6bc716](https://github.com/restorecommerce/resource-base-interface/commit/c6bc7161eaf68a7253bd34ca7f38b14502c2eefe))
* **ServiceBase:** id must be a string for collection deletion ([7c7382a](https://github.com/restorecommerce/resource-base-interface/commit/7c7382a5202d34261074292fd1a517b98cabddc4))

### Reverts

* Revert "fix(ServiceBase): id must be a string for collection deletion" ([10a7cef](https://github.com/restorecommerce/resource-base-interface/commit/10a7cefd269c1525c3d924c66152f334c55f2a7f))

## [1.10.1](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.10.0...@restorecommerce/resource-base-interface@1.10.1) (2026-06-16)

### Bug Fixes

* **protos:** update ostorage-srv to include new endpoint for modifying ACL ([a926db7](https://github.com/restorecommerce/resource-base-interface/commit/a926db76b7f96168dbb0ba227364137c07418e8b))

# [1.10.0](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.22...@restorecommerce/resource-base-interface@1.10.0) (2026-06-12)

### Bug Fixes

* **deps:** upgrade all to ES2025, intermediate ([df43aa5](https://github.com/restorecommerce/resource-base-interface/commit/df43aa566a05f4fc3e883dfe5bc088192cda7883))
* **packages:** remove all pretest builds ([d16ada1](https://github.com/restorecommerce/resource-base-interface/commit/d16ada199f057403bed2a99fa6762c95962919cd))

### Features

* **es2025:** upgrade all to es2025, unify all tsconfigs ([d8371fd](https://github.com/restorecommerce/resource-base-interface/commit/d8371fdaac384ca13aa7dfb64ef309c7a263dada))

## [1.9.22](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.21...@restorecommerce/resource-base-interface@1.9.22) (2026-05-27)

### Reverts

* Revert "chore(release): publish" ([a5b5a46](https://github.com/restorecommerce/resource-base-interface/commit/a5b5a46b191c4b885a97f427210000d9d6608fc3))
* Revert "chore(release): publish" ([3742433](https://github.com/restorecommerce/resource-base-interface/commit/37424334499eab0b3eeef9954eea402a70ec8bef))
* Revert "chore(release): publish" ([8e2001d](https://github.com/restorecommerce/resource-base-interface/commit/8e2001d2151fd217ddea103ff2b1bb5d5f0d5c6c))

## [1.9.21](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.20...@restorecommerce/resource-base-interface@1.9.21) (2026-05-12)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.9.20](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.19...@restorecommerce/resource-base-interface@1.9.20) (2026-05-11)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.9.19](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.18...@restorecommerce/resource-base-interface@1.9.19) (2026-04-07)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.9.18](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.17...@restorecommerce/resource-base-interface@1.9.18) (2026-03-31)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.9.17](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.16...@restorecommerce/resource-base-interface@1.9.17) (2026-03-23)

### Bug Fixes

* **chassis-srv:** find() confused with search query, not auto creating collections ([ef26087](https://github.com/restorecommerce/resource-base-interface/commit/ef26087962ef6741e6a1b58709deec412616b033))

## [1.9.16](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.15...@restorecommerce/resource-base-interface@1.9.16) (2026-02-17)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.9.15](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.14...@restorecommerce/resource-base-interface@1.9.15) (2026-02-16)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.9.14](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.13...@restorecommerce/resource-base-interface@1.9.14) (2026-02-12)

### Bug Fixes

* **resource-base-interface:** remove clutter ([0ca06f7](https://github.com/restorecommerce/resource-base-interface/commit/0ca06f765a0dde72cbad9b539e4b5ead52d3a424))

## [1.9.13](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.12...@restorecommerce/resource-base-interface@1.9.13) (2026-02-09)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.9.12](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.11...@restorecommerce/resource-base-interface@1.9.12) (2026-02-09)

### Bug Fixes

* **resource-base-interface:** make equal operator optional again ([4388e6d](https://github.com/restorecommerce/resource-base-interface/commit/4388e6d610566f7023be91afb46f05ae96fada23))

## [1.9.11](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.10...@restorecommerce/resource-base-interface@1.9.11) (2026-02-06)

### Bug Fixes

* **facade:** upgarde deps, add oidc test, mock services ([bc86afb](https://github.com/restorecommerce/resource-base-interface/commit/bc86afb14f5ae9ae1931c1250697656f16e2041b))
* **resource-base-interface:** experimental WorkerBase init topics sequential ([2d85d41](https://github.com/restorecommerce/resource-base-interface/commit/2d85d41f6b980f80847fbc3b1d597f1d979e7730))
* **resource-base-interface:** roleback to redis 4.7! ([f92809f](https://github.com/restorecommerce/resource-base-interface/commit/f92809f459320797404815a95ce4c0e844ba9d35))

### Reverts

* Revert "chore(release): publish" ([d508e8a](https://github.com/restorecommerce/resource-base-interface/commit/d508e8af9803a4a182d244f48172c5881b11ebd5))
* Revert "chore(release): publish" ([8db759f](https://github.com/restorecommerce/resource-base-interface/commit/8db759fd05eef801dd6ae60727ef1b763f5baafb))

## [1.9.10](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.9...@restorecommerce/resource-base-interface@1.9.10) (2025-11-11)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.9.9](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.8...@restorecommerce/resource-base-interface@1.9.9) (2025-11-01)

### Bug Fixes

* drop version to before failed version ([6a9fb99](https://github.com/restorecommerce/resource-base-interface/commit/6a9fb994f8284a4a856dace1d058c8cd1221bcbb))
* up log and indentation ([16cc72f](https://github.com/restorecommerce/resource-base-interface/commit/16cc72f0fa14c49db61f02f7204172ddd60a06c3))
* **worker_base:** add redis map that allows to register several redisClients by name ([37b561c](https://github.com/restorecommerce/resource-base-interface/commit/37b561c6ca5212295cd5e8e1c368ca97645e1d59))

## [1.9.9](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.8...@restorecommerce/resource-base-interface@1.9.9) (2025-11-01)

### Bug Fixes

* up log to publish lib ([b1ae492](https://github.com/restorecommerce/resource-base-interface/commit/b1ae49283fda3e0fe1c18109c6d3c80c28dc77ae))
* **worker_base:** add redis map that allows to register several redisClients by name ([37b561c](https://github.com/restorecommerce/resource-base-interface/commit/37b561c6ca5212295cd5e8e1c368ca97645e1d59))

## [1.9.10](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.9...@restorecommerce/resource-base-interface@1.9.10) (2025-10-30)

### Bug Fixes

* up log to publish lib ([b1ae492](https://github.com/restorecommerce/resource-base-interface/commit/b1ae49283fda3e0fe1c18109c6d3c80c28dc77ae))

## [1.9.9](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.8...@restorecommerce/resource-base-interface@1.9.9) (2025-10-30)

### Bug Fixes

* **worker_base:** add redis map that allows to register several redisClients by name ([37b561c](https://github.com/restorecommerce/resource-base-interface/commit/37b561c6ca5212295cd5e8e1c368ca97645e1d59))

## [1.9.8](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.7...@restorecommerce/resource-base-interface@1.9.8) (2025-10-24)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.9.7](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.6...@restorecommerce/resource-base-interface@1.9.7) (2025-10-16)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.9.6](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.5...@restorecommerce/resource-base-interface@1.9.6) (2025-10-15)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.9.5](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.4...@restorecommerce/resource-base-interface@1.9.5) (2025-10-06)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.9.4](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.3...@restorecommerce/resource-base-interface@1.9.4) (2025-10-06)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

## [1.9.3](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.2...@restorecommerce/resource-base-interface@1.9.3) (2025-10-02)

### Bug Fixes

* bump dependencies ([3570612](https://github.com/restorecommerce/resource-base-interface/commit/35706125e79566107ff575e6d0df0bb62d9add01))
* bump dependencies, fix dependencies ([ce367b7](https://github.com/restorecommerce/resource-base-interface/commit/ce367b75c3998dd87fc6827dca33f5fcd6a26493))
* fix broken dependencies ([d152086](https://github.com/restorecommerce/resource-base-interface/commit/d152086a503f45b098474568760947e2dacf081c))

## [1.9.2](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.1...@restorecommerce/resource-base-interface@1.9.2) (2025-09-17)

### Bug Fixes

* replace lodash with remeda ([155d5e3](https://github.com/restorecommerce/resource-base-interface/commit/155d5e3e99b1f6fcbe75260acde66d5a504872c6))

## [1.9.1](https://github.com/restorecommerce/resource-base-interface/compare/@restorecommerce/resource-base-interface@1.9.0...@restorecommerce/resource-base-interface@1.9.1) (2025-09-17)

**Note:** Version bump only for package @restorecommerce/resource-base-interface

# 1.9.0 (2025-09-17)

### Features

* move chassis-srv and resource-base-interface ([c5416f3](https://github.com/restorecommerce/resource-base-interface/commit/c5416f395cf3721a43f0900ccb6590af78c17803))

### 1.7.0 (April 25th, 2025)

- refine meta default behaviour
- add experimental resource aggregators

### 1.6.2 (June 27th, 2024)

- up deps

### 1.6.1 (May 14th, 2024)

- up chassis-srv for removing response logging

### 1.6.0 (April 20th, 2024)

- up custom arguments prefix (so that array can be supported for bind vars)

### 1.5.0 (April 15th, 2024)

- up deps

### 1.4.8 (March 19th, 2024)

- up deps

### 1.4.7 (February 29th, 2024)

- add null check

### 1.4.6 (February 29th, 2024)

- update deps

### 1.4.5 (February 21st, 2024)

- update deps

### 1.4.4 (November 26th, 2023)

- removed deprecated method (collection.load)

### 1.4.3 (November 25th, 2023)

- updated all dependencies (added created_by to meta object)

### 1.4.2 (November 20th, 2023)

- updated all dependencies

### 1.4.1 (November 15th, 2023)

- updated token proto for expires_in, last_login and user proto for last_access
- updated all dependencies

### 1.4.0 (September 19th, 2023)

- up node version and dependencies

### 1.3.0 (September 19th, 2023)

- up deps (made all fields optional in proto files)

### 1.2.5 (July 21st, 2023)

- up deps

### 1.2.4 (July 21st, 2023)

- up deps

### 1.2.3 (July 13th, 2023)

- fix typo for encoding buffer field handler type

### 1.2.2 (July 13th, 2023)

- support nested buffer fields and also multiple bufferfields per entity, dateTime stamp field handlers
- updated depeendencies

### 1.2.1 (June 19th, 2023)

- extended resource base to support for nested buffer fields
- updated depeendencies

### 1.2.0 (May 31st, 2023)

- updated dependencies (includes chassis-srv updates for updated ArangoJs), pluralize protos and meta owner changes

### 1.1.1 (October 14th, 2022)

- updated dependencies

### 1.1.0 (October 5th, 2022)

- integrated full text search
- updated deps

### 1.0.0 (August 25th, 2022)

- migrated to fully-typed grpc-client and server
- Up deps

### 0.2.15 (July 7th, 2022)

- Up deps

### 0.2.14 (June 28th, 2022)

- added empty check for filter

### 0.2.13 (June 28th, 2022)

- fixed nested filter to json conversion
- fixed logger messages
- up deps

### 0.2.12 (May 27th, 2022)

- up dependencies

### 0.2.11 (April 1st, 2022)

- fix date time for traversal field entities

### 0.2.10 (April 1st, 2022)

- added special field handlers based on dateTime field config

### 0.2.9 (March 23rd, 2022)

- add empty check condition comparing to undefined (fix for isEmpty filter operation)

### 0.2.8 (March 4th, 2022)

- removed empty check condition (fix for isEmpty filter operation)

### 0.2.7 (February 18th, 2022)

- updated chassis-srv (includes fix for offset store config)

### 0.2.6 (February 11th, 2022)

- updated dependencies

### 0.2.5 (February 7th, 2022)

- fix for strategy for fields for updated redis

### 0.2.4 (January 28th, 2022)

- remove bluebird and updated redis

### 0.2.3 (January 28th, 2022)

- fix traversal for changes in proto structure and updated tests
- updated dependencies

### 0.2.2 (December 22nd, 2021)

- updated RC dependencies

### 0.2.1 (December 9th, 2021)

- updated dependencies

### 0.2.0 (August 4th, 2021)

- updated create (to remove edgeDef creation) and delete method to match new proto structure response
- generate status array for create and update operations and up tests
- generate status array for upsert and improve error handling
- added status array for delete response
- filter structure changes
- updated grpc-client for tests, fix for filter handling (enum mapping), added error array to all tests

### 0.1.1 (May 18th, 2021)

- improved logging

### 0.1.0 (April 27th, 2021)

#### Contains breaking changes!

- switch to kafkajs
- change config format for events
- updated dependencies

### 0.0.9 (March 19th, 2021)

- fix create and update to support inbound edges
- updated depencies

### 0.0.8 (March 12th, 2021)

- changes to the graph traversal streaming API

### 0.0.7 (February 11th, 2021)

- updated dependencies

### 0.0.6 (November 18th, 2020)

- renamed fields _id, _rev, _key in graph proto
- updated dependencies

### 0.0.5 (August 19th, 2020)

- updated RC dependencies

### 0.0.4 (July 8th, 2020)

- updated grpc-client, kafka-client and other dependencies

### 0.0.3 (June 23rd, 2020)

- fix for read operation when filter is array

### 0.0.2 (June 10th, 2020)

- Updated dependencies
- fix for null check when decoding the strcut value (in case of $Or operator its possible that not all values are present)

### 0.0.1 (January 29th, 2020)

Initial share.
