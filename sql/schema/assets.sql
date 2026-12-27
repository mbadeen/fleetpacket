CREATE TYPE ownership_type AS ENUM ('OWNED', 'LEASED', 'FINANCED');

CREATE TABLE assets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    unit_number VARCHAR(64) NOT NULL,
    asset_type asset_type NOT NULL,
    year INT,
    make VARCHAR(100),
    model VARCHAR(100),
    vin VARCHAR(64),
    license_plate VARCHAR(32),
    plate_state VARCHAR(10) DEFAULT 'MI',

    is_over_10k_lbs BOOLEAN NOT NULL DEFAULT FALSE,
    is_interstate BOOLEAN NOT NULL DEFAULT FALSE,
    ownership_type ownership_type NOT NULL DEFAULT 'OWNED',

    qr_token VARCHAR(64) UNIQUE NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


CREATE INDEX idx_assets_company ON assets(company_id) WHERE is_active = TRUE;
