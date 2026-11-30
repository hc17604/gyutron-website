-- Add customer-specific business attributes without modifying existing status or ownership.
ALTER TABLE crm_customers ADD COLUMN customer_stage TEXT NOT NULL DEFAULT 'unset'
  CHECK(customer_stage IN ('unset','inquiry','sample_order','won','repeat'));
ALTER TABLE crm_customers ADD COLUMN purchase_intent INTEGER NOT NULL DEFAULT 0
  CHECK(typeof(purchase_intent) = 'integer' AND purchase_intent BETWEEN 0 AND 3);
ALTER TABLE crm_customers ADD COLUMN annual_purchase_band TEXT NOT NULL DEFAULT 'unset'
  CHECK(annual_purchase_band IN ('unset','under_10k','10k_50k','50k_100k','100k_plus'));
ALTER TABLE crm_customers ADD COLUMN purchase_category TEXT NOT NULL DEFAULT ''
  CHECK(length(purchase_category) <= 150);
ALTER TABLE crm_customers ADD COLUMN customer_source TEXT NOT NULL DEFAULT ''
  CHECK(length(customer_source) <= 150);
ALTER TABLE crm_customers ADD COLUMN in_pool INTEGER NOT NULL DEFAULT 0 CHECK(in_pool IN (0,1));
ALTER TABLE crm_customers ADD COLUMN pool_entered_at TEXT
  CHECK((in_pool = 0 AND pool_entered_at IS NULL) OR (in_pool = 1 AND pool_entered_at IS NOT NULL));

CREATE TABLE crm_customer_groups (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL COLLATE NOCASE UNIQUE CHECK(length(trim(name)) BETWEEN 1 AND 120),
  version INTEGER NOT NULL DEFAULT 1 CHECK(version > 0),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE crm_customer_group_members (
  group_id TEXT NOT NULL REFERENCES crm_customer_groups(id) ON DELETE CASCADE,
  customer_id TEXT NOT NULL REFERENCES crm_customers(public_id) ON DELETE CASCADE,
  PRIMARY KEY (group_id, customer_id)
) WITHOUT ROWID;

CREATE INDEX idx_crm_customer_group_members_customer ON crm_customer_group_members(customer_id,group_id);
CREATE INDEX idx_crm_customers_pool ON crm_customers(archived_at,in_pool,pool_entered_at);
CREATE INDEX idx_crm_customers_stage ON crm_customers(archived_at,in_pool,customer_stage);
CREATE INDEX idx_crm_activities_customer_occurred ON crm_activities(customer_id,occurred_at DESC,id DESC);
CREATE INDEX idx_crm_audit_opportunity_stage ON crm_audit(entity_id,created_at)
  WHERE entity_type = 'opportunities' AND action = 'updated';
CREATE INDEX idx_crm_customer_normalized_email ON crm_customers(lower(email)) WHERE email != '';
CREATE INDEX idx_ops_customer_payment_lookup ON ops_commerce_orders(customer_external_id,paid_at);
CREATE INDEX idx_ops_customer_order_email_lookup ON ops_commerce_orders(lower(customer_email));
