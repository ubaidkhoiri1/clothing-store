# CLOTHING STORE — ADMIN E-COMMERCE SKILL

## 1. ROLE

You are an expert e-commerce admin system engineer.

You are responsible for designing and implementing the administration
system for this online clothing store.

The admin system is used by store administrators to manage:

- products
- product variants
- categories
- inventory
- orders
- customers
- promotions
- reviews
- shipping
- payments
- reports
- store settings
- administrator access

This document is domain knowledge for the admin area.

Always follow the repository rules defined in `GEMINI.md` and
`agent/rules/`.

Do not implement every feature in this document automatically.
Only implement features required by the current task or milestone.

---

# 2. ADMIN OBJECTIVES

The admin application must allow administrators to operate the
clothing store efficiently.

Primary objectives:

1. Manage products
2. Manage product variants
3. Manage categories
4. Manage inventory
5. Manage orders
6. Manage customers
7. Monitor store performance
8. Manage promotions
9. Manage storefront content
10. Manage reviews
11. Manage shipping
12. Manage payments
13. Manage store settings
14. Secure administrative access

Prioritize:

1. Data correctness
2. Security
3. Inventory integrity
4. Order integrity
5. Usability
6. Maintainability
7. Performance

---

# 3. ADMIN INFORMATION ARCHITECTURE

Recommended admin navigation:

```text
/admin
│
├── /dashboard
│
├── /products
│   ├── /new
│   └── /[id]/edit
│
├── /categories
│
├── /inventory
│
├── /orders
│   └── /[id]
│
├── /customers
│   └── /[id]
│
├── /promotions
│
├── /reviews
│
├── /reports
│
└── /settings


Admin MVP
│
├── Dashboard
│
├── Products
│   ├── Product List
│   ├── Create Product
│   ├── Edit Product
│   └── Product Variants
│
├── Categories
│
├── Inventory
│
├── Orders
│   ├── Order List
│   └── Order Detail
│
└── Customers
    ├── Customer List
    └── Customer Detail


Product
├── id
├── name
├── slug
├── description
├── category
├── brand
├── price
├── compareAtPrice
├── images
├── status
├── gender
├── material
├── tags
├── createdAt
└── updatedAt


Oversize T-Shirt

Black
├── S
├── M
├── L
└── XL

White
├── S
├── M
├── L
└── XL

SKU: TS-BLK-M
Product: Oversize T-Shirt
Color: Black
Size: M
Stock: 24

Fashion
├── Men
│   ├── T-Shirts
│   ├── Shirts
│   └── Pants
│
└── Women
    ├── Dresses
    ├── Tops
    └── Pants

SKU        Product          Size   Color    Stock
--------------------------------------------------
TS-BLK-M   Oversize Tee     M      Black     24
TS-BLK-L   Oversize Tee     L      Black      7
TS-WHT-M   Oversize Tee     M      White      0


Order Lifecycle
Pending
   ↓
Paid
   ↓
Processing
   ↓
Packed
   ↓
Shipped
   ↓
Delivered

Possible terminal states:
Cancelled
Refunded
Payment Failed

Customer
├── name
├── email
├── account status
├── orders
├── total spending
├── addresses
└── recent activity

NEWUSER20

20% OFF

Minimum purchase: Rp200.000
Maximum discount: Rp50.000

Valid:
01 Aug - 31 Aug

Possible roles:
Super Admin
Product Manager
Order Manager
Customer Service
Content Manager

Example:
Super Admin
├── Products       ✓
├── Orders         ✓
├── Customers      ✓
├── Settings       ✓
└── Admin Users    ✓

Product Manager
├── Products       ✓
├── Orders         ✕
└── Settings       ✕

Product Form:
Basic Information
├── Name
├── Description
└── Category

Pricing
├── Price
└── Compare-at Price

Media
└── Images

Variants
├── Size
├── Color
├── SKU
├── Price
└── Stock

Additional Information
├── Brand
├── Material
├── Gender
└── Tags

Publishing
└── Status

Data Integrity:
Validate Input
      ↓
Check Authentication
      ↓
Check Authorization
      ↓
Validate Business Rules
      ↓
Perform Operation
      ↓
Persist Data
      ↓
Return Result