# Changelog

All notable changes to this module are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this module uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0]

Requires Companion 5.1 or later. Existing buttons keep working.

### Added

- A feedback, a variable and ready-made buttons show the selected video input.
- Ready-made buttons for the memories.
- The connection's log shows why the switcher refuses a command.
- Hostnames can be used as the address.

### Changed

- Moved to the current Companion module API.
- Transition time and audio levels are number fields, which can use variables and expressions. Saved values are converted.
- The module waits for the switcher to answer a command before it sends the next one, as Roland's manual asks.

## [1.0.2]

- Last release for Companion 2.
