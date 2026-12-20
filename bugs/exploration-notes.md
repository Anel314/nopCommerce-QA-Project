# Exploratory Testing Notes

| Date       | Area         | What I tried              | Result                                 | Bug?                         |
| ---------- | ------------ | ------------------------- | -------------------------------------- | ---------------------------- |
| 2026-12-20 | Registration | Email `a@b`               | Rejected with "Wrong email"            | No, correct                  |
| 2026-12-20 | Registration | Password `a`              | Rejected: must have 6 to 64 characters | No, correct                  |
| 2026-12-20 | Login        | Password `a`              | "Login unsuccessful"                   | No, correct                  |
| 2026-12-20 | Checkout     | F5 on confirmation page   | No duplicate order                     | No, correct                  |
| 2026-12-20 | Cart         | Quantity 0, -1, abc       | Handled correctly                      | No, correct                  |
| 2026-12-20 | Checkout     | 1-character zip and phone | Accepted                               | Observation: weak validation |
