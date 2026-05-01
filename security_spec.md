# Security Specification for MedChain India

## Data Invariants
1. A user can only access their own profile and orders.
2. An order must have a valid customer ID.
3. Medicine prices and prescription status are immutable from the client.
4. Orders follow a strict status transition (simplified for MVP).

## The Dirty Dozen (Test Payloads)
1. Set `role` to 'admin' as a customer.
2. Edit someone else's order.
3. Inject a 1MB string into `medicineId`.
4. Create an order for a different `customerId`.
5. Update `price` in an order after creation.
6. Bypass `email_verified` check (if strictly enforced).
7. List all orders in the system without filtering by `customerId`.
8. Delete a store's location data.
9. Change `totalAmount` of an existing order.
10. Upload a prescription for another user.
11. Set `status` to 'delivered' as a customer.
12. Bulk download medicines without authentication.

## Test Runner (Draft)
Implemented in `firestore.rules.test.ts` (conceptual).
