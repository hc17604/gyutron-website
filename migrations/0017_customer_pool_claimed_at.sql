-- Persist the latest claim. Older claims remain readable from their existing audit entry.
ALTER TABLE crm_customers ADD COLUMN pool_claimed_at TEXT;

CREATE INDEX idx_crm_audit_customer_claim ON crm_audit(entity_id,created_at DESC)
  WHERE entity_type = 'customers' AND action = 'pool_claimed';
