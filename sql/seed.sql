-- DO $$
-- DECLARE
--     v_company_id UUID := '11111111-1111-1111-1111-111111111111';
--     v_owner_id   UUID := '22222222-2222-2222-2222-222222222221';
--     v_admin_id   UUID := '22222222-2222-2222-2222-222222222222';
--     v_staff_id   UUID := '22222222-2222-2222-2222-222222222223';

--     v_truck_101  UUID := '33333333-3333-3333-3333-333333333301';
--     v_truck_104  UUID := '33333333-3333-3333-3333-333333333302';
--     v_trailer_12 UUID := '33333333-3333-3333-3333-333333333303';
--     v_cat_320    UUID := '33333333-3333-3333-3333-333333333304';

--     v_share_id   UUID := '44444444-4444-4444-4444-444444444401';
-- BEGIN
--     -- 1. Company Profile
--     INSERT INTO companies (id, name, industry_type, phone_number, contact_email, address_line1, city, state, zip_code, plan_tier)
--     VALUES (
--         v_company_id,
--         'Great Lakes Excavation & Hauling LLC',
--         'CONSTRUCTION',
--         '+13135550199',
--         'dispatch@greatlakeshauling.com',
--         '44200 Michigan Ave',
--         'Canton',
--         'MI',
--         '48188',
--         'GROWTH'
--     );

--     -- 2. Users
--     INSERT INTO users (id, company_id, cognito_sub, email, full_name, phone_number, role, can_manage_billing)
--     VALUES
--         (v_owner_id, v_company_id, 'cognito-sub-owner-01', 'mike@greatlakeshauling.com', 'Mike Kowalski', '+13135550101', 'OWNER', TRUE),
--         (v_admin_id, v_company_id, 'cognito-sub-admin-02', 'sarah@greatlakeshauling.com', 'Sarah Jenkins', '+13135550102', 'ADMIN', TRUE),
--         (v_staff_id, v_company_id, 'cognito-sub-staff-03', 'dan@greatlakeshauling.com', 'Dan Miller', NULL, 'STAFF', FALSE);

--     -- 3. Assets
--     INSERT INTO assets (id, company_id, unit_number, asset_type, year, make, model, vin, license_plate, plate_state, is_over_10k_lbs, is_interstate, is_leased_or_financed, qr_token)
--     VALUES
--         (v_truck_101, v_company_id, 'Truck #101', 'TRUCK', 2022, 'Kenworth', 'T880 Dump', '1NKZL40X5NJ482910', 'RB-4921', 'MI', TRUE, FALSE, FALSE, 'qr_truck101_live_token'),
--         (v_truck_104, v_company_id, 'Truck #104', 'TRUCK', 2020, 'Ford', 'F-750 Flatbed', '1FDWF7DC5LDF09182', 'RB-8810', 'MI', TRUE, TRUE, TRUE, 'qr_truck104_live_token'),
--         (v_trailer_12, v_company_id, 'Trailer #T-12', 'TRAILER', 2021, 'PJ Trailers', '24ft Equipment Tilt', '4P5T82429M1349012', 'C-99102', 'MI', TRUE, FALSE, FALSE, 'qr_trailer12_live_token'),
--         (v_cat_320, v_company_id, 'Excavator #EX-04', 'HEAVY_EQUIPMENT', 2019, 'Caterpillar', '320 GC Excavator', 'CAT0320GCZKT04819', NULL, NULL, TRUE, FALSE, TRUE, 'qr_ex04_live_token');

--     -- 4. Company-Level Compliance Records
--     INSERT INTO compliance_records (company_id, scope, asset_id, record_category, title, reference_number, s3_key, file_name, does_not_expire, expiration_date, status, uploaded_by)
--     VALUES
--         (v_company_id, 'COMPANY', NULL, 'USDOT_AUTH', 'USDOT Operating Authority', '3489210', 'companies/11111111-1111-1111-1111-111111111111/usdot_cert.pdf', 'usdot_authority.pdf', TRUE, NULL, 'ACTIVE', v_owner_id),
--         (v_company_id, 'COMPANY', NULL, 'MC_AUTH', 'FMCSA MC For-Hire Authority', 'MC-1194820', NULL, NULL, TRUE, NULL, 'ACTIVE', v_owner_id),
--         (v_company_id, 'COMPANY', NULL, 'AUTO_COI', 'Commercial Auto & MI No-Fault COI', 'POL-8849201', 'companies/11111111-1111-1111-1111-111111111111/coi_2026.pdf', 'gl_auto_coi_2026.pdf', FALSE, CURRENT_DATE + INTERVAL '185 days', 'ACTIVE', v_admin_id),
--         (v_company_id, 'COMPANY', NULL, 'W9_FORM', 'Signed Company W-9 (2026)', NULL, 'companies/11111111-1111-1111-1111-111111111111/w9_2026.pdf', 'great_lakes_w9.pdf', TRUE, NULL, 'ACTIVE', v_admin_id);

--     -- 5. Asset-Level Compliance Records
--     INSERT INTO compliance_records (company_id, scope, asset_id, record_category, title, reference_number, s3_key, file_name, does_not_expire, expiration_date, status, uploaded_by)
--     VALUES
--         (v_company_id, 'ASSET', v_truck_101, 'REGISTRATION', 'Michigan Commercial Plate Registration', 'RB-4921', 'assets/101/reg_2026.pdf', 'reg_truck101.pdf', FALSE, CURRENT_DATE + INTERVAL '240 days', 'ACTIVE', v_admin_id),
--         (v_company_id, 'ASSET', v_truck_101, 'ANNUAL_DOT', 'Annual DOT Safety Inspection', 'DOT-2026-101', 'assets/101/dot_2026.pdf', 'dot_insp_101.pdf', FALSE, CURRENT_DATE + INTERVAL '210 days', 'ACTIVE', v_admin_id),
--         (v_company_id, 'ASSET', v_truck_104, 'REGISTRATION', 'Michigan Apportioned IRP Cab Card', 'IRP-8810', 'assets/104/irp_2026.pdf', 'irp_cab_card_104.pdf', FALSE, CURRENT_DATE + INTERVAL '150 days', 'ACTIVE', v_admin_id),
--         (v_company_id, 'ASSET', v_truck_104, 'ANNUAL_DOT', 'Annual DOT Safety Inspection', 'DOT-2026-104', 'assets/104/dot_2026.pdf', 'dot_insp_104.pdf', FALSE, CURRENT_DATE + INTERVAL '12 days', 'ACTIVE', v_staff_id),
--         (v_company_id, 'ASSET', v_truck_104, 'ANNUAL_DOT', 'Annual DOT Safety Inspection (2025)', 'DOT-2025-104', 'assets/104/dot_2025.pdf', 'dot_insp_104_old.pdf', FALSE, CURRENT_DATE - INTERVAL '353 days', 'ARCHIVED', v_admin_id),
--         (v_company_id, 'ASSET', v_trailer_12, 'REGISTRATION', 'Michigan Trailer Plate Registration', 'C-99102', 'assets/t12/reg_2025.pdf', 'trailer_t12_reg.pdf', FALSE, CURRENT_DATE - INTERVAL '5 days', 'ACTIVE', v_staff_id),
--         (v_company_id, 'ASSET', v_cat_320, 'LIENHOLDER_COI', 'Cat Financial Loss Payee Insurance', 'CAT-LP-991', 'assets/ex04/cat_coi.pdf', 'cat_financial_coi.pdf', FALSE, CURRENT_DATE + INTERVAL '185 days', 'ACTIVE', v_admin_id),
--         (v_company_id, 'ASSET', v_cat_320, 'OWNERSHIP', 'Equipment Bill of Sale & Serial Cert', NULL, 'assets/ex04/bill_of_sale.pdf', 'cat320_bill_of_sale.pdf', TRUE, NULL, 'ACTIVE', v_owner_id);

--     -- 6. Sample Audit Share Link
--     INSERT INTO share_links (id, company_id, share_token, recipient_label, include_company_docs, expires_at, created_by)
--     VALUES (v_share_id, v_company_id, 'audit_ajax_paving_2026', 'Ajax Paving Subcontractor Packet', TRUE, NOW() + INTERVAL '30 days', v_admin_id);

--     INSERT INTO share_link_assets (share_link_id, asset_id)
--     VALUES
--         (v_share_id, v_truck_101),
--         (v_share_id, v_cat_320);
-- END $$;

DO $$
DECLARE
    v_company_id UUID := '11111111-1111-1111-1111-111111111111';
    v_owner_id   UUID := '22222222-2222-2222-2222-222222222221';
    v_admin_id   UUID := '22222222-2222-2222-2222-222222222222';
    v_staff_id   UUID := '22222222-2222-2222-2222-222222222223';
    v_truck_101  UUID := '33333333-3333-3333-3333-333333333301';
    v_truck_104  UUID := '33333333-3333-3333-3333-333333333302';
    v_trailer_12 UUID := '33333333-3333-3333-3333-333333333303';
    v_cat_320    UUID := '33333333-3333-3333-3333-333333333304';
    v_truck_105  UUID := '33333333-3333-3333-3333-333333333305';
    v_truck_108  UUID := '33333333-3333-3333-3333-333333333306';
    v_truck_112  UUID := '33333333-3333-3333-3333-333333333307';
    v_truck_115  UUID := '33333333-3333-3333-3333-333333333308';
    v_trailer_15 UUID := '33333333-3333-3333-3333-333333333309';
    v_trailer_18 UUID := '33333333-3333-3333-3333-333333333310';
    v_trailer_21 UUID := '33333333-3333-3333-3333-333333333311';
    v_deere_333g UUID := '33333333-3333-3333-3333-333333333312';
    v_komatsu_01 UUID := '33333333-3333-3333-3333-333333333313';
    v_share_id   UUID := '44444444-4444-4444-4444-444444444401';
    
BEGIN
    -- 1. Company Profile
    INSERT INTO companies (id, name, industry_type, phone_number, contact_email, address_line1, city, state, zip_code, plan_tier)
    VALUES (v_company_id, 'Great Lakes Excavation & Hauling LLC', 'CONSTRUCTION', '+13135550199', 'dispatch@greatlakeshauling.com', '44200 Michigan Ave', 'Canton', 'MI', '48188', 'GROWTH');

    -- 2. Users
    INSERT INTO users (id, company_id, cognito_sub, email, full_name, phone_number, role, can_manage_billing)
    VALUES
        (v_owner_id, v_company_id, 'cognito-sub-owner-01', 'mike@greatlakeshauling.com', 'Mike Kowalski', '+13135550101', 'OWNER', TRUE),
        (v_admin_id, v_company_id, 'cognito-sub-admin-02', 'sarah@greatlakeshauling.com', 'Sarah Jenkins', '+13135550102', 'ADMIN', TRUE),
        (v_staff_id, v_company_id, 'cognito-sub-staff-03', 'dan@greatlakeshauling.com', 'Dan Miller', NULL, 'STAFF', FALSE);

    -- 3. Assets
    INSERT INTO assets (id, company_id, unit_number, asset_type, year, make, model, vin, license_plate, plate_state, is_over_10k_lbs, is_interstate, is_leased_or_financed, qr_token)
    VALUES
        (v_truck_101, v_company_id, 'Truck #101', 'TRUCK', 2022, 'Kenworth', 'T880 Dump', '1NKZL40X5NJ482910', 'RB-4921', 'MI', TRUE, FALSE, FALSE, 'qr_truck101_live_token'),
        (v_truck_104, v_company_id, 'Truck #104', 'TRUCK', 2020, 'Ford', 'F-750 Flatbed', '1FDWF7DC5LDF09182', 'RB-8810', 'MI', TRUE, TRUE, TRUE, 'qr_truck104_live_token'),
        (v_trailer_12, v_company_id, 'Trailer #T-12', 'TRAILER', 2021, 'PJ Trailers', '24ft Equipment Tilt', '4P5T82429M1349012', 'C-99102', 'MI', TRUE, FALSE, FALSE, 'qr_trailer12_live_token'),
        (v_cat_320, v_company_id, 'Excavator #EX-04', 'HEAVY_EQUIPMENT', 2019, 'Caterpillar', '320 GC Excavator', 'CAT0320GCZKT04819', NULL, NULL, TRUE, FALSE, TRUE, 'qr_ex04_live_token'),
        (v_truck_105, v_company_id, 'Truck #105', 'TRUCK', 2023, 'Peterbilt', '567 Tri-Axle Dump', '1NPCL40X8PD819204', 'RB-5102', 'MI', TRUE, FALSE, TRUE, 'qr_truck105_live_token'),
        (v_truck_108, v_company_id, 'Truck #108', 'TRUCK', 2021, 'Freightliner', 'M2 106 Box Truck', '3ALACWFC5MDMT4921', 'RB-6319', 'MI', TRUE, TRUE, FALSE, 'qr_truck108_live_token'),
        (v_truck_112, v_company_id, 'Truck #112', 'TRUCK', 2024, 'Ford', 'F-550 Service Utility', '1FDUF5HT4RDA10482', 'RB-7740', 'MI', TRUE, FALSE, TRUE, 'qr_truck112_live_token'),
        (v_truck_115, v_company_id, 'Truck #115', 'TRUCK', 2018, 'Mack', 'Granite GU713', '1M2AX07C9JM038411', 'RB-2094', 'MI', TRUE, TRUE, FALSE, 'qr_truck115_live_token'),
        (v_trailer_15, v_company_id, 'Trailer #T-15', 'TRAILER', 2022, 'Fontaine', '53ft Step Deck', '13N1532C6N1548290', 'C-44210', 'MI', TRUE, TRUE, FALSE, 'qr_trailer15_live_token'),
        (v_trailer_18, v_company_id, 'Trailer #T-18', 'TRAILER', 2020, 'Big Tex', '14GN Gooseneck', '16VGX2028L6091834', 'C-71839', 'MI', TRUE, FALSE, FALSE, 'qr_trailer18_live_token'),
        (v_trailer_21, v_company_id, 'Trailer #T-21', 'TRAILER', 2023, 'Trail King', 'TK110HDG Lowboy', '1TKC05338PM084712', 'C-88512', 'MI', TRUE, TRUE, TRUE, 'qr_trailer21_live_token'),
        (v_deere_333g, v_company_id, 'Skid Steer #SS-02', 'HEAVY_EQUIPMENT', 2022, 'John Deere', '333G Compact Track', '1T0333GMANJ394810', NULL, NULL, FALSE, FALSE, FALSE, 'qr_ss02_live_token'),
        (v_komatsu_01, v_company_id, 'Loader #WL-01', 'HEAVY_EQUIPMENT', 2021, 'Komatsu', 'WA320-8 Wheel Loader', 'KMTWA129CM0084920', NULL, NULL, TRUE, FALSE, TRUE, 'qr_wl01_live_token');
    
    -- 4. Company-Level Compliance Records
    INSERT INTO compliance_records (company_id, scope, asset_id, record_category, title, reference_number, s3_key, file_name, does_not_expire, expiration_date, status, uploaded_by)
    VALUES
        (v_company_id, 'COMPANY', NULL, 'USDOT_AUTH', 'USDOT Operating Authority', '3489210', 'companies/11111111-1111-1111-1111-111111111111/usdot_cert.pdf', 'usdot_authority.pdf', TRUE, NULL, 'ACTIVE', v_owner_id),
        (v_company_id, 'COMPANY', NULL, 'MC_AUTH', 'FMCSA MC For-Hire Authority', 'MC-1194820', NULL, NULL, TRUE, NULL, 'ACTIVE', v_owner_id),
        (v_company_id, 'COMPANY', NULL, 'AUTO_COI', 'Commercial Auto & MI No-Fault COI', 'POL-8849201', 'companies/11111111-1111-1111-1111-111111111111/coi_2026.pdf', 'gl_auto_coi_2026.pdf', FALSE, CURRENT_DATE + INTERVAL '185 days', 'ACTIVE', v_admin_id),
        (v_company_id, 'COMPANY', NULL, 'W9_FORM', 'Signed Company W-9 (2026)', NULL, 'companies/11111111-1111-1111-1111-111111111111/w9_2026.pdf', 'great_lakes_w9.pdf', TRUE, NULL, 'ACTIVE', v_admin_id);

    -- 5. Asset-Level Compliance Records
    INSERT INTO compliance_records (company_id, scope, asset_id, record_category, title, reference_number, s3_key, file_name, does_not_expire, expiration_date, status, uploaded_by)
    VALUES
        (v_company_id, 'ASSET', v_truck_101, 'REGISTRATION', 'Michigan Commercial Plate Registration', 'RB-4921', 'assets/101/reg_2026.pdf', 'reg_truck101.pdf', FALSE, CURRENT_DATE + INTERVAL '240 days', 'ACTIVE', v_admin_id),
        (v_company_id, 'ASSET', v_truck_101, 'ANNUAL_DOT', 'Annual DOT Safety Inspection', 'DOT-2026-101', 'assets/101/dot_2026.pdf', 'dot_insp_101.pdf', FALSE, CURRENT_DATE + INTERVAL '210 days', 'ACTIVE', v_admin_id),
        (v_company_id, 'ASSET', v_truck_104, 'REGISTRATION', 'Michigan Apportioned IRP Cab Card', 'IRP-8810', 'assets/104/irp_2026.pdf', 'irp_cab_card_104.pdf', FALSE, CURRENT_DATE + INTERVAL '150 days', 'ACTIVE', v_admin_id),
        (v_company_id, 'ASSET', v_truck_104, 'ANNUAL_DOT', 'Annual DOT Safety Inspection', 'DOT-2026-104', 'assets/104/dot_2026.pdf', 'dot_insp_104.pdf', FALSE, CURRENT_DATE + INTERVAL '12 days', 'ACTIVE', v_staff_id),
        (v_company_id, 'ASSET', v_truck_104, 'ANNUAL_DOT', 'Annual DOT Safety Inspection (2025)', 'DOT-2025-104', 'assets/104/dot_2025.pdf', 'dot_insp_104_old.pdf', FALSE, CURRENT_DATE - INTERVAL '353 days', 'ARCHIVED', v_admin_id),
        (v_company_id, 'ASSET', v_trailer_12, 'REGISTRATION', 'Michigan Trailer Plate Registration', 'C-99102', 'assets/t12/reg_2025.pdf', 'trailer_t12_reg.pdf', FALSE, CURRENT_DATE - INTERVAL '5 days', 'ACTIVE', v_staff_id),
        (v_company_id, 'ASSET', v_cat_320, 'LIENHOLDER_COI', 'Cat Financial Loss Payee Insurance', 'CAT-LP-991', 'assets/ex04/cat_coi.pdf', 'cat_financial_coi.pdf', FALSE, CURRENT_DATE + INTERVAL '185 days', 'ACTIVE', v_admin_id),
        (v_company_id, 'ASSET', v_cat_320, 'OWNERSHIP', 'Equipment Bill of Sale & Serial Cert', NULL, 'assets/ex04/bill_of_sale.pdf', 'cat320_bill_of_sale.pdf', TRUE, NULL, 'ACTIVE', v_owner_id),
        (v_company_id, 'ASSET', v_truck_105, 'REGISTRATION', 'Michigan Commercial Plate Registration', 'RB-5102', 'assets/105/reg_2026.pdf', 'reg_truck105.pdf', FALSE, CURRENT_DATE + INTERVAL '260 days', 'ACTIVE', v_admin_id),
        (v_company_id, 'ASSET', v_truck_105, 'ANNUAL_DOT', 'Annual DOT Safety Inspection', 'DOT-2026-105', 'assets/105/dot_2026.pdf', 'dot_insp_105.pdf', FALSE, CURRENT_DATE + INTERVAL '190 days', 'ACTIVE', v_admin_id),
        (v_company_id, 'ASSET', v_truck_105, 'LIENHOLDER_COI', 'PACCAR Financial Loss Payee COI', 'PAC-COI-105', 'assets/105/paccar_coi.pdf', 'paccar_coi_105.pdf', FALSE, CURRENT_DATE + INTERVAL '185 days', 'ACTIVE', v_admin_id),
        (v_company_id, 'ASSET', v_truck_108, 'REGISTRATION', 'Michigan Apportioned IRP Cab Card', 'IRP-6319', 'assets/108/irp_2026.pdf', 'irp_cab_card_108.pdf', FALSE, CURRENT_DATE + INTERVAL '6 days', 'ACTIVE', v_admin_id),
        (v_company_id, 'ASSET', v_truck_108, 'ANNUAL_DOT', 'Annual DOT Safety Inspection', 'DOT-2026-108', 'assets/108/dot_2026.pdf', 'dot_insp_108.pdf', FALSE, CURRENT_DATE + INTERVAL '175 days', 'ACTIVE', v_staff_id),
        (v_company_id, 'ASSET', v_truck_112, 'REGISTRATION', 'Michigan Commercial Plate Registration', 'RB-7740', 'assets/112/reg_2026.pdf', 'reg_truck112.pdf', FALSE, CURRENT_DATE + INTERVAL '310 days', 'ACTIVE', v_admin_id),
        (v_company_id, 'ASSET', v_truck_112, 'LIENHOLDER_COI', 'Ford Credit Commercial Lease COI', 'FC-COI-112', 'assets/112/ford_coi.pdf', 'ford_credit_coi_112.pdf', FALSE, CURRENT_DATE + INTERVAL '185 days', 'ACTIVE', v_admin_id),
        (v_company_id, 'ASSET', v_truck_115, 'REGISTRATION', 'Michigan Apportioned IRP Cab Card', 'IRP-2094', 'assets/115/irp_2026.pdf', 'irp_cab_card_115.pdf', FALSE, CURRENT_DATE + INTERVAL '22 days', 'ACTIVE', v_admin_id),
        (v_company_id, 'ASSET', v_truck_115, 'ANNUAL_DOT', 'Annual DOT Safety Inspection', 'DOT-2025-115', 'assets/115/dot_2025.pdf', 'dot_insp_115.pdf', FALSE, CURRENT_DATE - INTERVAL '14 days', 'ACTIVE', v_staff_id),
        (v_company_id, 'ASSET', v_trailer_15, 'REGISTRATION', 'Michigan Permanent Trailer Registration', 'C-44210', 'assets/t15/reg_perm.pdf', 'trailer_t15_reg.pdf', TRUE, NULL, 'ACTIVE', v_admin_id),
        (v_company_id, 'ASSET', v_trailer_15, 'ANNUAL_DOT', 'Annual DOT Trailer Inspection', 'DOT-2026-T15', 'assets/t15/dot_2026.pdf', 'dot_insp_t15.pdf', FALSE, CURRENT_DATE + INTERVAL '27 days', 'ACTIVE', v_staff_id),
        (v_company_id, 'ASSET', v_trailer_18, 'REGISTRATION', 'Michigan Trailer Plate Registration', 'C-71839', 'assets/t18/reg_2025.pdf', 'trailer_t18_reg.pdf', FALSE, CURRENT_DATE - INTERVAL '41 days', 'ACTIVE', v_staff_id),
        (v_company_id, 'ASSET', v_trailer_21, 'REGISTRATION', 'Michigan Permanent Trailer Registration', 'C-88512', 'assets/t21/reg_perm.pdf', 'trailer_t21_reg.pdf', TRUE, NULL, 'ACTIVE', v_admin_id),
        (v_company_id, 'ASSET', v_trailer_21, 'ANNUAL_DOT', 'Annual DOT Trailer Inspection', 'DOT-2026-T21', 'assets/t21/dot_2026.pdf', 'dot_insp_t21.pdf', FALSE, CURRENT_DATE + INTERVAL '290 days', 'ACTIVE', v_admin_id),
        (v_company_id, 'ASSET', v_trailer_21, 'LIENHOLDER_COI', 'Commercial Trailer Equipment COI', 'TK-COI-T21', 'assets/t21/tk_coi.pdf', 'trail_king_coi_t21.pdf', FALSE, CURRENT_DATE + INTERVAL '185 days', 'ACTIVE', v_admin_id),
        (v_company_id, 'ASSET', v_deere_333g, 'OWNERSHIP', 'John Deere Bill of Sale & Serial Cert', NULL, 'assets/ss02/bill_of_sale.pdf', 'deere333g_bill_of_sale.pdf', TRUE, NULL, 'ACTIVE', v_owner_id),
        (v_company_id, 'ASSET', v_komatsu_01, 'LIENHOLDER_COI', 'Komatsu Financial Loss Payee Insurance', 'KMT-LP-402', 'assets/wl01/komatsu_coi.pdf', 'komatsu_financial_coi.pdf', FALSE, CURRENT_DATE + INTERVAL '185 days', 'ACTIVE', v_admin_id),
        (v_company_id, 'ASSET', v_komatsu_01, 'OWNERSHIP', 'Equipment Purchase Agreement & Serial Cert', NULL, 'assets/wl01/bill_of_sale.pdf', 'komatsu_wa320_ownership.pdf', TRUE, NULL, 'ACTIVE', v_owner_id);

    -- 6. Sample Audit Share Link
    INSERT INTO share_links (id, company_id, share_token, recipient_label, include_company_docs, expires_at, created_by)
    VALUES (v_share_id, v_company_id, 'audit_ajax_paving_2026', 'Ajax Paving Subcontractor Packet', TRUE, NOW() + INTERVAL '30 days', v_admin_id);

    INSERT INTO share_link_assets (share_link_id, asset_id)
    VALUES
        (v_share_id, v_truck_101),
        (v_share_id, v_cat_320);
END $$;
