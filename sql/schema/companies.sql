CREATE TABLE companies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    industry_type VARCHAR(64) NOT NULL DEFAULT 'GENERAL_FLEET',
    phone_number VARCHAR(32),
    contact_email VARCHAR(255),
    address_line1 VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(32) DEFAULT 'MI',
    zip_code VARCHAR(20),
    stripe_customer_id VARCHAR(255),
    plan_tier VARCHAR(50) NOT NULL DEFAULT 'STARTER',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
