# Playwright E-Commerce Automation

Automated test suite for [Swag Labs](https://www.saucedemo.com) using Playwright with Page Object Model (POM) pattern.

## Tech Stack
- Playwright
- JavaScript
- Page Object Model (POM)

## Test Coverage
| Test Suite | Tests | Status |
|------------|-------|--------|
| Login Tests | 4 | ✅ All Pass |
| Inventory Tests | 6 | ✅ All Pass |
| Cart Tests | 3 | ✅ All Pass |
| Checkout Tests | 2 | ✅ All Pass |
| **Total** | **15** | ✅ **All Pass** |

## Users Tested
| User | Behavior |
|------|----------|
| standard_user | Normal flow |
| locked_out_user | Login blocked |
| problem_user | Images broken |
| performance_glitch_user | Slow login |

## Project Structure
pages/                  → POM classes
tests/                  → Test specs
playwright.config.js    → Configuration

## Run Tests
```bash
npm install
npx playwright install chromium
npx playwright test
```