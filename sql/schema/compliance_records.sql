CREATE TABLE compliance_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    scope record_scope NOT NULL,
    asset_id UUID REFERENCES assets(id) ON DELETE CASCADE,
    record_category VARCHAR(64) NOT NULL,
    title VARCHAR(255) NOT NULL,
    reference_number VARCHAR(100),
    notes TEXT,
    s3_key TEXT,
    file_name VARCHAR(255),
    does_not_expire BOOLEAN NOT NULL DEFAULT FALSE,
    expiration_date DATE,
    status doc_status NOT NULL DEFAULT 'ACTIVE',
    include_in_packet BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT chk_record_scope_asset CHECK (
        (scope = 'COMPANY' AND asset_id IS NULL) OR
        (scope = 'ASSET' AND asset_id IS NOT NULL)
    ),
    CONSTRAINT chk_expiration_logic CHECK (
        (does_not_expire = TRUE AND expiration_date IS NULL) OR
        (does_not_expire = FALSE AND expiration_date IS NOT NULL)
    )
);

CREATE INDEX idx_records_company_active ON compliance_records(company_id, scope) WHERE status = 'ACTIVE';
CREATE INDEX idx_records_asset_active ON compliance_records(asset_id) WHERE status = 'ACTIVE';
CREATE INDEX idx_records_expiring ON compliance_records(expiration_date) WHERE status = 'ACTIVE' AND does_not_expire = FALSE;
