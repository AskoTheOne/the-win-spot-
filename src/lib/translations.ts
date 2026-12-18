export type Language = 'en' | 'fr' | 'ar';

export type TranslationKey =
    | 'choosePlan.paused.subtitle'
    | 'choosePlan.paused.title'
    | 'dashboard'
    | 'campaigns'
    | 'settings'
    | 'create_new'
    | 'logout'
    | 'welcome'
    // Navigation
    | 'nav_features'
    | 'nav_how_it_works'
    | 'nav_pricing'
    | 'nav_faq'
    | 'get_started'
    | 'nav_login'
    // Dashboard
    | 'nav_dashboard'
    | 'nav_create'
    | 'nav_campaigns'
    | 'nav_settings'
    | 'nav_leads'
    | 'nav_branding'
    | 'nav_requests'
    | 'dashboard_welcome'
    // Create Campaign
    | 'create_campaign_title'
    | 'create_live_preview'
    | 'create_action_launch'
    | 'create_status_launching'
    | 'create_status_uploading_logo'
    | 'create_status_uploading_bg'
    | 'create_powered_by'
    | 'create_campaign_name_label'
    | 'create_campaign_name_placeholder'
    | 'create_game_selection_title'
    | 'create_branding_title'
    | 'create_branding_desc'
    | 'create_branding_preset'
    | 'create_branding_custom'
    | 'create_background_title'
    | 'create_background_desc'
    | 'create_prizes_title'
    | 'create_prizes_desc'
    | 'create_social_requirements_title'
    | 'create_social_requirements_desc'
    | 'prize_try_again'
    | 'game_spin_title' | 'game_spin_desc'
    | 'game_scratch_title' | 'game_scratch_desc'
    | 'select_brand_preset'
    | 'upload_custom'
    | 'library'
    | 'preview_title'
    | 'spin_button'
    | 'add_prize'
    | 'add_try_again'
    | 'total_weight'
    // Campaigns Page
    | 'campaigns_title'
    | 'campaigns_subtitle'
    | 'campaigns_new_button'
    | 'campaigns_empty_title'
    | 'campaigns_empty_desc'
    | 'campaigns_table_name'
    | 'campaigns_table_type'
    | 'campaigns_table_status'
    | 'campaigns_table_leads'
    | 'campaigns_table_created'
    | 'campaigns_table_actions'
    // Leads Page
    | 'leads_title'
    | 'leads_subtitle'
    | 'leads_export_button'
    | 'leads_search_placeholder'
    | 'leads_filter_game'
    | 'leads_filter_all'
    | 'leads_table_phone'
    | 'leads_table_prize'
    | 'leads_toast_no_leads'
    | 'leads_toast_exported'
    | 'leads_table_game'
    | 'leads_table_date'
    | 'leads_empty_title'
    | 'leads_empty_desc'
    // Branding Page
    | 'branding_title_page'
    | 'branding_subtitle_page'
    | 'branding_create_button'
    | 'branding_empty_title'
    | 'branding_empty_desc'
    | 'branding_dialog_title'
    | 'branding_dialog_desc'
    | 'branding_form_name_label'
    | 'branding_form_name_placeholder'
    | 'branding_form_logo_label'
    | 'branding_form_colors_label'
    | 'branding_form_primary_label'
    | 'branding_form_secondary_label'
    | 'branding_form_accent_label'
    | 'branding_preview_title'
    | 'branding_delete_dialog_title'
    | 'branding_delete_dialog_desc'
    | 'branding_delete_confirm'
    | 'branding_toast_created'
    | 'branding_toast_deleted'
    // Dashboard Overview
    | 'dashboard_stats_leads'
    | 'dashboard_stats_active'
    | 'dashboard_stats_views'
    | 'dashboard_stats_conversion'
    | 'dashboard_quick_actions'
    | 'dashboard_qa_create_title' | 'dashboard_qa_create_desc'
    | 'dashboard_qa_branding_title' | 'dashboard_qa_branding_desc'
    | 'dashboard_qa_leads_title' | 'dashboard_qa_leads_desc'
    | 'dashboard_chart_leads'
    | 'dashboard_chart_leads_desc'
    | 'dashboard_top_campaigns'
    | 'dashboard_recent_activity'
    | 'dashboard_no_activity'
    | 'dashboard_no_data'
    // Settings Page
    | 'settings_title'
    | 'settings_subtitle'
    | 'settings_profile_title'
    | 'settings_profile_desc'
    | 'settings_business_name'
    | 'settings_phone'
    | 'settings_email'
    | 'settings_save_button'
    | 'settings_security_title'
    | 'settings_security_desc'
    | 'settings_current_password'
    | 'settings_new_password'
    | 'settings_confirm_password'
    | 'settings_change_password'
    | 'settings_subscription_title'
    | 'settings_subscription_desc'
    | 'settings_danger_zone'
    | 'settings_delete_account'
    // Hero
    | 'hero_badge'
    | 'hero_title_1'
    | 'hero_title_highlight'
    | 'hero_subtitle'
    | 'hero_cta_plans'
    | 'hero_cta_demo'
    | 'hero_watch_demo'
    | 'hero_trust_badge'
    | 'hero_stat_1' | 'hero_stat_2' | 'hero_stat_3'
    // Sections
    | 'trusted_by'
    | 'features_title'
    | 'features_desc'
    | 'features_list_1'
    | 'features_list_2'
    | 'features_list_3'
    | 'features_label'
    | 'features_without_title' | 'features_without_1' | 'features_without_2' | 'features_without_3'
    | 'features_with_title' | 'features_with_1' | 'features_with_2' | 'features_with_3'
    | 'features_stat_number' | 'features_stat_label'
    | 'process_title'
    | 'process_step_1_title' | 'process_step_1_desc'
    | 'process_step_2_title' | 'process_step_2_desc'
    | 'process_step_3_title' | 'process_step_3_desc'
    | 'use_cases_title'
    | 'use_cases_subtitle'
    | 'use_case_1_title' | 'use_case_1_desc' | 'use_case_1_outcome'
    | 'use_case_2_title' | 'use_case_2_desc' | 'use_case_2_outcome'
    | 'use_case_3_title' | 'use_case_3_desc' | 'use_case_3_outcome'
    | 'testimonials_title'
    | 'testimonial_text' | 'testimonial_author' | 'testimonial_role'
    | 'pricing_title'
    | 'pricing_subtitle'
    | 'pricing_monthly' | 'pricing_6months' | 'pricing_annual'
    | 'pricing_most_popular' | 'pricing_save_20' | 'pricing_billed_annually'
    | 'pricing_desc_monthly' | 'pricing_desc_6months' | 'pricing_desc_annual'
    | 'pricing_label_6months' | 'pricing_label_annual'
    | 'pricing_cta_monthly' | 'pricing_cta_6months' | 'pricing_cta_annual'
    | 'pricing_feat_5_campaigns' | 'pricing_feat_100_campaigns' | 'pricing_feat_1000_leads' | 'pricing_feat_no_branding'
    | 'pricing_feat_1_credit' | 'pricing_feat_6_credits' | 'pricing_feat_12_credits'
    | 'pricing_feat_unlimited_campaigns' | 'pricing_feat_10k_leads' | 'pricing_feat_remove_branding' | 'pricing_feat_priority_support'
    | 'pricing_feat_all_pro' | 'pricing_feat_unlimited_leads' | 'pricing_feat_dedicated_manager'
    | 'dashboard_stats_credits'
    | 'free_trial_title'
    | 'free_trial_desc'
    | 'start_trial'
    | 'faq_title'
    | 'faq_subtitle'
    | 'final_cta_title'
    | 'final_cta_subtitle'
    // FAQ Items (1-10)
    | 'faq_q_1' | 'faq_a_1'
    | 'faq_q_2' | 'faq_a_2'
    | 'faq_q_3' | 'faq_a_3'
    | 'faq_q_4' | 'faq_a_4'
    | 'faq_q_5' | 'faq_a_5'
    | 'faq_q_6' | 'faq_a_6'
    | 'faq_q_7' | 'faq_a_7'
    | 'faq_q_8' | 'faq_a_8'
    | 'faq_q_9' | 'faq_a_9'
    | 'faq_q_10' | 'faq_a_10'
    // Section Labels
    | 'section_label_process' | 'section_label_use_cases' | 'section_label_testimonials' | 'section_label_pricing'
    // Process Section (new)
    | 'process_subtitle'
    | 'process_step_1_mini_title' | 'process_step_1_mini_desc'
    | 'process_step_2_mini_title' | 'process_step_2_mini_desc'
    | 'process_step_3_mini_title' | 'process_step_3_mini_desc'
    | 'process_cta'
    // Use Cases (new)
    | 'use_case_1_tag' | 'use_case_2_tag' | 'use_case_3_tag'
    | 'use_case_1_prize_1' | 'use_case_1_prize_2' | 'use_case_1_prize_3'
    | 'use_case_2_prize_1' | 'use_case_2_prize_2' | 'use_case_2_prize_3'
    | 'use_case_3_prize_1' | 'use_case_3_prize_2' | 'use_case_3_prize_3'
    | 'use_case_1_stat' | 'use_case_1_stat_desc'
    | 'use_case_2_stat' | 'use_case_2_stat_desc'
    | 'use_case_3_stat' | 'use_case_3_stat_desc'
    | 'use_cases_stat_1_value' | 'use_cases_stat_1_label'
    | 'use_cases_stat_2_value' | 'use_cases_stat_2_label'
    | 'use_cases_stat_3_value' | 'use_cases_stat_3_label'
    // Testimonials (new)
    | 'testimonials_subtitle'
    | 'testimonial_1_text' | 'testimonial_1_name' | 'testimonial_1_role' | 'testimonial_1_time' | 'testimonial_1_highlight' | 'testimonial_1_suffix'
    | 'testimonial_2_text' | 'testimonial_2_name' | 'testimonial_2_role' | 'testimonial_2_time' | 'testimonial_2_highlight' | 'testimonial_2_suffix'
    | 'testimonial_3_text' | 'testimonial_3_name' | 'testimonial_3_role' | 'testimonial_3_time' | 'testimonial_3_highlight' | 'testimonial_3_suffix'
    | 'testimonials_aggregate'
    // Pricing (new)
    | 'pricing_trust_line' | 'pricing_guarantee'
    | 'pricing_plan_starter' | 'pricing_plan_professional' | 'pricing_plan_business'
    | 'pricing_included' | 'pricing_everything_starter' | 'pricing_everything_pro'
    | 'pricing_save_detail_6m' | 'pricing_save_detail_annual'
    | 'pricing_feat_qr_gen' | 'pricing_feat_basic_analytics' | 'pricing_feat_email_support'
    | 'pricing_feat_custom_branding_2' | 'pricing_feat_priority_support_2'
    | 'pricing_feat_priority_email' | 'pricing_feat_advanced_analytics'
    | 'pricing_feat_custom_qr' | 'pricing_feat_ab_testing'
    | 'pricing_feat_phone_chat' | 'pricing_feat_api_access'
    | 'pricing_feat_white_label' | 'pricing_feat_multi_location' | 'pricing_feat_custom_integrations'
    | 'pricing_new_badge'
    | 'pricing_per_month' | 'pricing_per_6months' | 'pricing_per_year'
    // Flyer Showcase Section
    | 'showcase_label' | 'showcase_title' | 'showcase_subtitle'
    | 'showcase_1_badge' | 'showcase_1_title' | 'showcase_1_desc'
    | 'showcase_2_badge' | 'showcase_2_title' | 'showcase_2_desc'
    | 'showcase_3_badge' | 'showcase_3_title' | 'showcase_3_desc'
    // Free Trial Form
    | 'ft_title' | 'ft_subtitle' | 'ft_full_name' | 'ft_phone' | 'ft_business_name' | 'ft_city' | 'ft_business_type' | 'ft_type_cafe' | 'ft_type_restaurant' | 'ft_type_store' | 'ft_type_beauty' | 'ft_type_gym' | 'ft_type_other' | 'ft_type_other_placeholder' | 'ft_biggest_challenge' | 'ft_chal_retention' | 'ft_chal_google' | 'ft_chal_data' | 'ft_chal_followers' | 'ft_chal_other' | 'ft_chal_other_placeholder' | 'ft_submit' | 'ft_submitting' | 'ft_success' | 'ft_error'
    // Advanced Analytics
    | 'analytics_title' | 'analytics_subtitle'
    | 'analytics_unlock_title' | 'analytics_unlock_desc' | 'analytics_upgrade_btn' | 'analytics_back_btn'
    | 'analytics_feat_play' | 'analytics_feat_play_desc'
    | 'analytics_feat_win' | 'analytics_feat_win_desc'
    | 'analytics_feat_prize' | 'analytics_feat_prize_desc'
    | 'analytics_total_plays' | 'analytics_total_plays_desc'
    | 'analytics_win_rate' | 'analytics_win_rate_desc'
    | 'analytics_redemption_rate' | 'analytics_redemption_rate_desc'
    | 'analytics_email_capture' | 'analytics_email_capture_desc'
    | 'analytics_chart_plays' | 'analytics_chart_plays_desc'
    | 'analytics_chart_winloss' | 'analytics_no_data'
    | 'analytics_top_campaigns' | 'analytics_top_campaigns_desc' | 'analytics_no_campaigns'
    | 'analytics_table_campaign' | 'analytics_table_views' | 'analytics_table_plays'
    | 'analytics_table_leads' | 'analytics_table_conversion' | 'analytics_table_winrate'
    | 'analytics_chart_prize' | 'analytics_chart_prize_desc'
    | 'analytics_game_type' | 'analytics_game_type_desc'
    | 'analytics_spin_to_win' | 'analytics_scratch_and_win' | 'analytics_loading_chart'
    | 'analytics_range_7d' | 'analytics_range_30d' | 'analytics_range_90d' | 'analytics_range_all'
    | 'analytics_wins' | 'analytics_losses'

    // Per-campaign Analytics
    | 'campaign_analytics_back' | 'campaign_analytics_views' | 'campaign_analytics_plays'
    | 'campaign_analytics_leads' | 'campaign_analytics_win_rate' | 'campaign_analytics_redemption'
    | 'campaign_analytics_chart_leads' | 'campaign_analytics_chart_leads_desc'
    | 'campaign_analytics_funnel' | 'campaign_analytics_funnel_desc'
    | 'campaign_analytics_prize_dist' | 'campaign_analytics_prize_dist_desc'
    | 'campaign_analytics_recent_leads' | 'campaign_analytics_recent_leads_desc' | 'campaign_analytics_no_leads'
    | 'campaign_analytics_recent_last' | 'campaign_analytics_recent_of' | 'campaign_analytics_recent_total'
    | 'campaign_analytics_table_phone' | 'campaign_analytics_table_prize' | 'campaign_analytics_table_result'
    | 'campaign_analytics_table_redeemed' | 'campaign_analytics_table_date'
    | 'campaign_analytics_badge_won' | 'campaign_analytics_badge_lost' | 'campaign_analytics_badge_yes' | 'campaign_analytics_badge_no'

    // Onboarding Modal
    | 'ob_step1_title' | 'ob_step1_text' | 'ob_step1_btn'
    | 'ob_step2_title' | 'ob_step2_text' | 'ob_next'
    | 'ob_step3_title' | 'ob_step3_text'
    | 'ob_step4_title' | 'ob_step4_text' | 'ob_start_winning'
    | 'ob_skip' | 'ob_saving'

    // Pricing
    | 'pricing_downgrade_title' | 'pricing_downgrade_desc_part1' | 'pricing_downgrade_desc_part2' | 'pricing_downgrade_cancel' | 'pricing_downgrade_confirm'
    | 'pricing_save_17' | 'pricing_current_plan' | 'pricing_upgrade' | 'pricing_downgrade'
    | 'pricing_choose_growth' | 'pricing_get_plan' | 'pricing_includes' | 'pricing_everything_growth'
    | 'pricing_soon'

    // Choose Plan
    | 'choose_plan_title' | 'choose_plan_subtitle' | 'choose_plan_free_badge'
    | 'choose_plan_free_title' | 'choose_plan_free_desc' | 'choose_plan_free_duration'
    | 'choose_plan_requesting' | 'choose_plan_request_btn' | 'choose_plan_includes'
    | 'choose_plan_feat_1' | 'choose_plan_feat_2' | 'choose_plan_feat_3'
    | 'choose_plan_feat_4' | 'choose_plan_feat_5' | 'choose_plan_feat_6'
    | 'choose_plan_footer'

    // Campaign Edit / Create
    | 'scratch_card_locked'

    // Design Request Tooltip
    | 'design_req_tooltip_loading'
    | 'design_req_tooltip_credits'
    | 'design_req_tooltip_unlimited'
    | 'design_req_tooltip_empty'
    // Plans & Features
    | 'plan_starter' | 'plan_growth' | 'plan_business'
    | 'plan_starter_desc' | 'plan_growth_desc' | 'plan_business_desc'
    | 'plan_feat_active_5' | 'plan_feat_active_20' | 'plan_feat_active_unlimited'
    | 'plan_feat_qr' | 'plan_feat_analytics_basic' | 'plan_feat_analytics_adv' | 'plan_feat_analytics_camp'
    | 'plan_feat_social_gate' | 'plan_feat_branding' | 'plan_feat_white_label'
    | 'plan_feat_success_mgr' | 'plan_feat_support_wa' | 'plan_feat_remove_brand'
    | 'plan_feat_credits_1' | 'plan_feat_credits_4' | 'plan_feat_credits_10'
    | 'plan_badge_popular' | 'pricing_monthly' | 'pricing_yearly' | 'pricing_billed_as' | 'pricing_per_year'
    | 'pricing_toast_success' | 'pricing_toast_error'
    | 'pricing_everything_starter'
    | 'settings_placeholder_email'
    | 'settings_placeholder_phone'
    | 'settings_placeholder_company'
    | 'requests_dialog_yes_cancel'
    | 'requests_dialog_keep'
    | 'requests_dialog_refund_note'
    | 'requests_dialog_desc'
    | 'requests_dialog_title'
    | 'requests_file_unavailable'
    | 'requests_action_download'
    | 'requests_action_cancel'
    | 'requests_table_final_design'
    | 'requests_table_submitted'
    | 'requests_table_status'
    | 'requests_table_domain'
    | 'requests_table_campaign'
    | 'requests_view_campaigns_btn'
    | 'requests_empty_desc'
    | 'requests_empty_title'
    | 'requests_subtitle'
    | 'requests_title'
    | 'requests_toast_cancel_failed'
    | 'requests_toast_cancelled'
    | 'requests_status_unknown'
    | 'requests_status_cancelled'
    | 'requests_status_rejected'
    | 'requests_status_completed'
    | 'requests_status_working'
    | 'requests_status_pending'
    | 'requests_toast_load_failed'
    | 'branding_delete_warning_desc'
    | 'branding_delete_warning'
    | 'branding_color_accent_title'
    | 'branding_color_secondary_title'
    | 'branding_color_primary_title'
    | 'branding_color_suffix'
    | 'branding_colors_suffix'
    | 'branding_checking_usage'
    | 'branding_delete_detach'
    | 'bg_preset_target'
    | 'bg_preset_restaurant'
    | 'bg_preset_play_2'
    | 'bg_preset_play_1'
    | 'bg_preset_pizza'
    | 'bg_preset_gym_4'
    | 'bg_preset_gym_3'
    | 'bg_preset_gym_2'
    | 'bg_preset_gym_1'
    | 'bg_preset_coffee_2'
    | 'bg_preset_coffee_1'
    | 'bg_preset_cakes'
    | 'bg_preset_burger'
    | 'bg_preset_barber_3'
    | 'bg_preset_barber_2'
    | 'bg_preset_barber_1'
    | 'category_other'
    | 'category_play'
    | 'category_gym'
    | 'category_coffee'
    | 'category_barber'
    | 'category_food'
    | 'create_preview_using_logo_desc'
    | 'create_preview_using_logo'
    | 'create_preview_scratch'
    | 'create_preview_win'
    | 'create_preview_live'
    | 'create_social_lock'
    | 'create_social_tiktok'
    | 'create_social_google'
    | 'create_social_instagram'
    | 'create_bg_limits'
    | 'create_bg_preview'
    | 'create_bg_none'
    | 'create_bg_category'
    | 'create_bg_upload'
    | 'create_bg_library'
    | 'create_custom_optional'
    | 'create_custom_accent'
    | 'create_custom_secondary'
    | 'create_custom_primary'
    | 'create_custom_logo_limits'
    | 'create_custom_logo_upload'
    | 'create_custom_logo'
    | 'create_preset_choose'
    | 'create_preset_empty_desc'
    | 'create_preset_empty_title'
    | 'create_growth_business_only_toast'
    | 'create_growth_business_only'
    | 'create_toast_create_failed'
    | 'create_toast_launched'
    | 'create_toast_prizes_min'
    | 'create_toast_enter_name'
    | 'create_toast_bg_upload_failed'
    | 'create_toast_bg_invalid'
    | 'create_toast_bg_limit'
    | 'create_toast_try_again_buffer'
    | 'create_toast_prize_percentage'
    | 'create_toast_prize_name'
    | 'create_toast_upload_failed'
    | 'create_toast_size_limit'
    | 'campaigns_form_no_credits'
    | 'campaigns_form_submit'
    | 'campaigns_form_notes_placeholder'
    | 'campaigns_form_notes'
    | 'campaigns_form_domain_specify'
    | 'campaigns_form_domain_placeholder'
    | 'campaigns_form_domain'
    | 'campaigns_form_logo_limits'
    | 'campaigns_form_diff_logo'
    | 'campaigns_form_using_logo_desc'
    | 'campaigns_form_using_logo'
    | 'campaigns_form_logo'
    | 'campaigns_form_title'
    | 'campaigns_assets_flyer_no_credits'
    | 'campaigns_assets_flyer_req_btn'
    | 'campaigns_assets_flyer_submitting'
    | 'campaigns_assets_flyer_success_desc'
    | 'campaigns_assets_flyer_success'
    | 'campaigns_assets_flyer_desc'
    | 'campaigns_assets_flyer_unlimited'
    | 'campaigns_assets_flyer_title'
    | 'campaigns_assets_link_title'
    | 'campaigns_assets_qr_download'
    | 'campaigns_assets_qr_title'
    | 'campaigns_assets_title'
    | 'campaigns_toast_autopause_failed'
    | 'campaigns_pause_dialog_btn'
    | 'campaigns_pause_dialog_cancel'
    | 'campaigns_pause_dialog_desc'
    | 'campaigns_pause_dialog_title'
    | 'campaigns_delete_dialog_btn'
    | 'campaigns_delete_dialog_cancel'
    | 'campaigns_delete_dialog_desc'
    | 'campaigns_delete_dialog_title'
    | 'campaigns_edit_dialog_save'
    | 'campaigns_edit_dialog_cancel'
    | 'campaigns_edit_dialog_label'
    | 'campaigns_edit_dialog_desc'
    | 'campaigns_edit_dialog_title'
    | 'campaigns_dropdown_delete'
    | 'campaigns_dropdown_resume'
    | 'campaigns_dropdown_pause'
    | 'campaigns_dropdown_edit'
    | 'campaigns_dropdown_no_credits'
    | 'campaigns_dropdown_req_design'
    | 'campaigns_dropdown_view_assets'
    | 'campaigns_credits_none'
    | 'campaigns_credits_remaining'
    | 'campaigns_credit_remaining'
    | 'campaigns_credits_loading'
    | 'campaigns_toast_req_failed'
    | 'campaigns_toast_req_submitted'
    | 'campaigns_toast_specify_domain'
    | 'campaigns_toast_select_domain'
    | 'campaigns_toast_qr_downloaded'
    | 'campaigns_toast_copied'
    | 'campaigns_toast_delete_failed'
    | 'campaigns_toast_deleted'
    | 'campaigns_toast_rename_failed'
    | 'campaigns_toast_renamed'
    | 'campaigns_toast_status_failed'
    | 'campaigns_paused_word'
    | 'campaigns_resumed'
    | 'campaigns_toast_status_updated'
    | 'campaigns_status_badge_draft'
    | 'campaigns_status_paused'
    | 'campaigns_status_active'
    | 'domain_other'
    | 'domain_real_estate'
    | 'domain_fitness'
    | 'domain_beauty'
    | 'domain_retail'
    | 'domain_cafe'
    | 'domain_restaurant'
    | 'something_went_wrong'
    | 'choose_plan_failed_request_trial'
    | 'choose_plan_trial_activated'
    | 'choose_plan_request_received'
    | 'campaigns_status_draft'
    | 'campaign_analytics_edit'
    | 'dashboard_loading_chart'
    | 'dashboard_leads_views_ratio'
    | 'dashboard_lead_captured'
    | 'leads_of'
    | 'leads_loading'
    | 'leads_load_more'
    | 'settings_cancel'
    | 'settings_edit'
    | 'settings_email_reverify'
    | 'settings_current_plan'
    | 'settings_inactive'
    | 'settings_expires'
    | 'settings_renews'
    | 'settings_in_days'
    | 'settings_expired'
    | 'settings_upgrade_plan'
    | 'settings_manage_sub'
    | 'settings_need_higher_limits'
    | 'settings_delete_desc'
    | 'settings_delete_dialog_title'
    | 'settings_delete_dialog_desc'
    | 'settings_delete_type_confirm'
    | 'settings_delete_placeholder'
    | 'settings_delete_btn_confirm'
    | 'settings_toast_invalid_email'
    | 'settings_toast_verification_sent'
    | 'settings_toast_save_failed'
    | 'settings_toast_save_success'
    | 'settings_toast_fill_passwords'
    | 'settings_toast_pass_short'
    | 'settings_toast_pass_mismatch'
    | 'settings_toast_pass_success'
    | 'settings_toast_pass_failed'
    | 'settings_toast_delete_success'
    | 'settings_toast_delete_failed'
    | 'branding_click_upload'
    | 'branding_upload_limits'
    | 'branding_optional'
    | 'branding_toast_load_failed'
    | 'branding_toast_size_limit'
    | 'branding_toast_upload_failed'
    | 'branding_toast_enter_name'
    | 'branding_toast_primary_required'
    | 'branding_toast_create_failed'
    | 'branding_toast_delete_failed'
    | 'branding_saving'
    | 'branding_uploading'
    | 'branding_cancel'
    | 'auth_back_to_home'
    | 'auth_welcome_back'
    | 'auth_sign_in_desc'
    | 'auth_email'
    | 'auth_password'
    | 'auth_password_placeholder'
    | 'auth_remember_me'
    | 'auth_signing_in'
    | 'auth_sign_in'
    | 'auth_or'
    | 'auth_dont_have_account'
    | 'auth_all_rights_reserved'
    | 'auth_create_account_title'
    | 'auth_get_started'
    | 'auth_business_name'
    | 'auth_business_placeholder'
    | 'auth_confirm_password'
    | 'auth_confirm_placeholder'
    | 'auth_creating_account'
    | 'auth_create_account'
    | 'auth_already_have_account'
    | 'auth_validation_mismatch'
    | 'auth_validation_short'
    | 'auth_placeholder_email'
    | 'auth_placeholder_min_chars'
    | 'ft_back'
    | 'ft_return_home'
    | 'prize_mgr_desc'
    | 'prize_mgr_game_config'
    | 'prize_mgr_wheel_slices'
    | 'prize_mgr_slices'
    | 'prize_mgr_prizes_label'
    | 'prize_mgr_prizes_count'
    | 'prize_mgr_prize_number'
    | 'prize_mgr_total_warning'
    | 'checkout_btn_loading'
    | 'checkout_btn_config_error'
    | 'checkout_btn_error'
    | 'play_campaign_paused'
    | 'play_campaign_paused_desc'
    | 'play_campaign_inactive'
    | 'play_campaign_inactive_desc'
    | 'play_game_not_found'
    | 'play_game_not_found_desc'
    | 'play_error_title'
    | 'play_error_desc'
    | 'play_error_retry'
    | 'play_spin_to_win'
    | 'play_scratch_to_win'
    | 'play_spin_now'
    | 'play_scratch_me'
    | 'play_coming_soon'
    | 'play_loading'
    | 'play_win_code_ready'
    | 'play_prev_code'
    | 'play_already_won'
    | 'play_already_played'
    | 'play_better_luck'
    | 'play_used_daily'
    | 'play_didnt_win'
    | 'play_mabrouk'
    | 'play_scratch_fail_cover'
    | 'play_scratch_shimmer'
    | 'play_scratch_silver_foil'
    | 'play_scratch_won_desc'
    | 'play_scratch_lose_desc'
    | 'play_sg_unlocked'
    | 'play_sg_title'
    | 'play_sg_ready'
    | 'play_sg_action_prefix'
    | 'play_sg_unlock_btn'
    | 'play_st_unlocked'
    | 'play_st_title'
    | 'play_st_desc'
    | 'play_st_ready'
    | 'play_st_unlock_btn'
    | 'play_sv_verifying'
    | 'play_sv_opening'
    | 'play_sv_waiting'
    | 'play_sv_verifying_platform'
    | 'play_sv_confirmed_google'
    | 'play_sv_confirmed_follow'
    | 'play_sv_action_instagram'
    | 'play_sv_action_tiktok'
    | 'play_sv_action_google'
    | 'play_sv_instagram'
    | 'play_sv_tiktok'
    | 'play_sv_google'
    | 'play_req_whatsapp'
    | 'play_req_consent'
    | 'play_req_phone_placeholder'
    | 'play_req_title'
    | 'play_req_desc'
    | 'play_req_invalid_phone'
    | 'play_req_submit_btn'
    | 'play_win_claim_btn'
    | 'play_win_toast_already_claimed'
    | 'play_win_toast_failed'
    | 'play_win_enter_phone'
    | 'play_btn_close'
    | 'play_btn_continue'
    | 'play_so_close'
    | 'play_btn_spin_again'
    | 'play_scratch_tap_reveal'
    | 'play_scratch_revealed'
    | 'play_congrats'
    | 'play_verified'
    | 'play_unlocking'
    | 'play_success'
    | 'play_sv_action_google_maps'
    | 'play_sv_action_review'
    | 'play_sv_action_follow'
    | 'play_win_try_again_desc'
    | 'play_win_you_won'
    | 'play_win_screenshot_warning'
    | 'play_win_saved_code_btn'
    | 'play_win_phone_placeholder'
    | 'play_win_invalid_phone'
    | 'play_win_consent_label'
    | 'play_win_claiming'
    | 'play_spin_center'
    | 'play_you_won_lbl'
    | 'play_back_to_home_btn'
    | 'play_welcome_back_title'
    | 'play_show_to_staff'
    // New Bank Transfer Checkout & Settings keys
    | 'checkout_choose_plan'
    | 'checkout_plan_starter'
    | 'checkout_plan_standard'
    | 'checkout_plan_premium'
    | 'checkout_monthly'
    | 'checkout_yearly'
    | 'checkout_save_17'
    | 'checkout_select_payment'
    | 'checkout_secured_info'
    | 'checkout_method_card'
    | 'checkout_method_cih'
    | 'checkout_method_attijari'
    | 'checkout_method_agent'
    | 'checkout_btn_confirm'
    | 'checkout_btn_back_methods'
    | 'checkout_steps_title'
    | 'checkout_step_open_app'
    | 'checkout_step_add_beneficiary'
    | 'checkout_acc_number'
    | 'checkout_copy'
    | 'checkout_full_rib'
    | 'checkout_beneficiary_name'
    | 'checkout_deposit_amount'
    | 'checkout_motif_title'
    | 'checkout_motif_warning'
    | 'checkout_btn_done'
    | 'checkout_btn_back_instructions'
    | 'checkout_thank_you'
    | 'checkout_upload_receipt_desc'
    | 'checkout_upload_receipt_title'
    | 'checkout_upload_limits'
    | 'checkout_uploading'
    | 'checkout_btn_submit_receipt'
    | 'checkout_success_title'
    | 'checkout_success_desc'
    | 'checkout_order_ref'
    | 'checkout_payment_method'
    | 'checkout_amount'
    | 'checkout_btn_dashboard'
    | 'checkout_toast_billing_err'
    | 'checkout_toast_link_failed'
    | 'checkout_toast_size_limit'
    | 'checkout_toast_select_receipt'
    | 'checkout_toast_upload_success'
    | 'checkout_toast_copied_acc'
    | 'checkout_toast_copied_rib'
    | 'checkout_toast_copied_ref'
    | 'settings_scheduled_change'
    | 'settings_scheduled_change_desc'
    | 'settings_btn_activate_wa'
    | 'settings_manage_sub_desc'
    | 'settings_btn_contact_wa'
    | 'settings_wa_change_msg'
    | 'settings_wa_manage_msg'
    | 'checkout_wa_message'
    | 'pricing_toast_bank_transfer_switch'
    | 'pricing_toast_scheduled_switch'
    ;

export type Translations = {
    [key in Language]: {
        [k in TranslationKey]: string;
    };
};

export const translations: Translations = {
    en: {
        "choosePlan.paused.subtitle": "Your subscription has ended. Choose a plan below to reactivate your account.",
        "choosePlan.paused.title": "Your account is paused",
        dashboard: 'Dashboard',
        campaigns: 'Campaigns',
        settings: 'Settings',
        create_new: 'Create New',
        logout: 'Logout',
        welcome: 'Welcome',
        // Navigation
        nav_features: 'Features',
        nav_how_it_works: 'How it Works',
        nav_pricing: 'Pricing',
        nav_faq: 'FAQ',
        get_started: 'Get Started',
        nav_login: 'Login',
        // Dashboard
        nav_dashboard: 'Overview', // Dashboard home usually "Overview"
        nav_create: 'Create Campaign',
        nav_campaigns: 'My Campaigns',
        nav_settings: 'Settings',
        nav_leads: 'Leads',
        nav_branding: 'Branding',
        nav_requests: 'Design Requests',
        dashboard_welcome: 'Overview',
        // Create Campaign
        create_campaign_title: 'Create New Campaign',
        create_live_preview: 'Live Preview',
        create_action_launch: 'Launch Campaign',
        create_status_launching: 'Launching...',
        create_status_uploading_logo: 'Uploading Logo...',
        create_status_uploading_bg: 'Uploading Background...',
        create_powered_by: 'Powered by The Win Spot',
        create_campaign_name_label: 'Campaign Name',
        create_campaign_name_placeholder: 'e.g., Summer Sale Giveaway',
        create_game_selection_title: 'Choose Your Game',
        create_branding_title: 'Branding',
        create_branding_desc: 'Choose how your game will look.',
        create_branding_preset: 'Select Preset',
        create_branding_custom: 'Custom Branding',
        create_background_title: 'Game Background',
        create_background_desc: 'Choose a background for your game screen.',
        create_prizes_title: 'Prize Manager',
        create_prizes_desc: 'Set weights to control prize probability.',
        create_social_requirements_title: 'Unlock Requirements',
        create_social_requirements_desc: 'Require users to complete social actions before playing.',
        prize_try_again: 'Try Again',
        game_spin_title: 'Spin the Wheel',
        game_spin_desc: 'Classic wheel game for high engagement.',
        game_scratch_title: 'Scratch & Win',
        game_scratch_desc: 'Instant reveal excitement.',
        select_brand_preset: 'Select Brand Preset',
        upload_custom: 'Upload Custom',
        library: 'Library',
        preview_title: 'Your Campaign',
        spin_button: 'SPIN NOW',
        add_prize: 'Add Prize',
        add_try_again: 'Add Buffer Option',
        total_weight: 'Total Allocation',
        // Campaigns Page
        campaigns_title: 'My Campaigns',
        campaigns_subtitle: 'Manage and monitor your gamified campaigns.',
        campaigns_new_button: 'New Campaign',
        campaigns_empty_title: 'No campaigns yet',
        campaigns_empty_desc: 'Create your first gamified campaign to start collecting leads.',
        campaigns_table_name: 'Name',
        campaigns_table_type: 'Type',
        campaigns_table_status: 'Status',
        campaigns_table_leads: 'Leads',
        campaigns_table_created: 'Created At',
        campaigns_table_actions: 'Actions',
        // Leads Page
        leads_title: 'Lead Management',
        leads_subtitle: 'leads collected',
        leads_export_button: 'Export to CSV',
        leads_search_placeholder: 'Search by phone number...',
        leads_filter_game: 'Filter by Game',
        leads_filter_all: 'All Games',
        leads_table_phone: 'Phone',
        leads_table_prize: 'Prize Won',
        leads_toast_no_leads: 'No leads to export',
        leads_toast_exported: 'CSV exported successfully',
        leads_table_game: 'Game Played',
        leads_table_date: 'Date',
        leads_empty_title: 'No leads found',
        leads_empty_desc: 'Share your campaign to start collecting leads.',
        // Branding Page
        branding_title_page: 'Brand Presets',
        branding_subtitle_page: 'Create and manage brand identities for your campaigns.',
        branding_create_button: 'Create Preset',
        branding_empty_title: 'No brand presets yet',
        branding_empty_desc: 'Create your first brand preset to use across campaigns.',
        branding_dialog_title: 'Create Brand Preset',
        branding_dialog_desc: 'Add a new brand preset with your logo and colors (max 3 colors).',
        branding_form_name_label: 'Preset Name',
        branding_form_name_placeholder: 'e.g., Summer Campaign',
        branding_form_logo_label: 'Logo',
        branding_form_colors_label: 'Colors (max 3)',
        branding_form_primary_label: 'Primary',
        branding_form_secondary_label: 'Secondary',
        branding_form_accent_label: 'Accent',
        branding_preview_title: 'Preview',
        branding_delete_dialog_title: 'Delete Brand Preset?',
        branding_delete_dialog_desc: 'This will permanently delete "{name}". This action cannot be undone.',
        branding_delete_confirm: 'Delete Preset',
        branding_toast_created: 'Brand preset created!',
        branding_toast_deleted: 'Preset deleted',
        // Dashboard Overview
        dashboard_stats_leads: 'Total Leads',
        dashboard_stats_active: 'Active Campaigns',
        dashboard_stats_views: 'Total Views',
        dashboard_stats_conversion: 'Conversion Rate',
        dashboard_quick_actions: 'Quick Actions',
        dashboard_qa_create_title: 'Create Campaign',
        dashboard_qa_create_desc: 'Launch a new gamified campaign',
        dashboard_qa_branding_title: 'Branding',
        dashboard_qa_branding_desc: 'Customize your brand presets',
        dashboard_qa_leads_title: 'View Leads',
        dashboard_qa_leads_desc: 'Export and manage your leads',
        dashboard_chart_leads: 'Leads Over Time',
        dashboard_chart_leads_desc: 'Last 30 days',
        dashboard_top_campaigns: 'Top Campaigns',
        dashboard_recent_activity: 'Recent Activity',
        dashboard_no_activity: 'No recent activity. Leads will appear here when captured.',
        dashboard_no_data: 'No lead data available',
        // Settings Page
        settings_title: 'Account Settings',
        settings_subtitle: 'Manage your profile, security, and subscription.',
        settings_profile_title: 'Profile',
        settings_profile_desc: 'Your business information',
        settings_business_name: 'Business Name',
        settings_phone: 'Phone Number',
        settings_email: 'Email Address',
        settings_save_button: 'Save Profile',
        settings_security_title: 'Security',
        settings_security_desc: 'Manage your password',
        settings_current_password: 'Current Password',
        settings_new_password: 'New Password',
        settings_confirm_password: 'Confirm New Password',
        settings_change_password: 'Change Password',
        settings_subscription_title: 'Subscription',
        settings_subscription_desc: 'Manage your billing and plan',
        settings_danger_zone: 'Danger Zone',
        settings_delete_account: 'Delete Account',
        // Hero
        hero_badge: 'Live Demo Available',
        hero_title_1: 'Multiply Your Leads with',
        hero_title_highlight: 'Gamified Campaigns.',
        hero_subtitle: 'Turn passive visitors into active leads. Create engaging Spin-to-Win and Scratch Card games in seconds.',
        hero_cta_plans: 'See Plans & Pricing',
        hero_cta_demo: 'Watch Demo',
        hero_watch_demo: 'Watch how it works',
        hero_trust_badge: '1,000+ businesses already growing with gamification',
        hero_stat_1: '89% engagement',
        hero_stat_2: '3.5x more leads',
        hero_stat_3: '30s setup',
        // Sections
        trusted_by: 'Trusted by innovative brands',
        features_title: 'Stop Losing 98% of Your Traffic.',
        features_desc: 'Traditional popups get ignored. Gamification flips the script — turning passive scrollers into excited participants who willingly share their contact info for a chance to win.',
        features_list_1: 'Increase conversion rates by 3-4x',
        features_list_2: 'Collect verified WhatsApp numbers',
        features_list_3: 'Boost customer engagement instantly',
        features_label: 'The Problem',
        features_without_title: 'Without Gamification',
        features_without_1: '~2% conversion rate',
        features_without_2: 'Ignored popups & forms',
        features_without_3: 'Anonymous, lost traffic',
        features_with_title: 'With TheWinSpot',
        features_with_1: '12%+ conversion rate',
        features_with_2: 'Gamified engagement',
        features_with_3: 'Verified WhatsApp leads',
        features_stat_number: '98%',
        features_stat_label: 'of traffic is wasted without gamification',
        process_title: 'How It Works',
        process_step_1_title: 'Scan or Click',
        process_step_1_desc: 'Customer scans a QR code at your store or taps a link you share online — no app needed.',
        process_step_2_title: 'Play & Win',
        process_step_2_desc: 'They spin the wheel or scratch a card for a chance to win prizes — instant fun, instant engagement.',
        process_step_3_title: 'Claim & Collect',
        process_step_3_desc: 'To claim their prize, they enter their WhatsApp number — verified instantly. You get a real lead.',
        use_cases_title: 'Built for Every Business',
        use_cases_subtitle: 'See how businesses like yours are using gamified campaigns to drive growth.',
        use_case_1_title: 'Cafés & Coffee Shops',
        use_case_1_desc: 'Turn every coffee break into a lead. Offer free drinks, loyalty points, or discount coupons through gamified experiences.',
        use_case_1_outcome: 'Average 3.5x increase in customer database within 30 days.',
        use_case_2_title: 'Restaurants & Dining',
        use_case_2_desc: 'Capture diners\' attention before the check arrives. Spin for desserts, discounts on next visit, or exclusive menu items.',
        use_case_2_outcome: '87% prize claim rate with verified WhatsApp numbers.',
        use_case_3_title: 'Retail Stores',
        use_case_3_desc: 'Transform window shoppers into engaged customers. Gamify the shopping experience with instant-win promotions.',
        use_case_3_outcome: '42% higher return visit rate from game participants.',
        testimonials_title: 'Trusted by Rising Brands',
        testimonial_text: '"This tool completely changed how we collect leads. Our database grew by 500% in a month!"',
        testimonial_author: 'Sarah Jenkins',
        testimonial_role: 'Marketing Director',
        pricing_title: 'Simple, Transparent Pricing',
        pricing_subtitle: 'Choose the plan that fits your growth.',
        pricing_6months: '6 Months',
        pricing_annual: 'Annual',
        pricing_most_popular: 'Most Popular',
        pricing_save_20: 'Save 20% instantly',
        pricing_billed_annually: 'Billed annually',
        pricing_desc_monthly: 'Perfect for testing.',
        pricing_desc_6months: 'Best value for short-term campaigns.',
        pricing_desc_annual: 'For serious businesses.',
        pricing_label_6months: 'Save ~15%',
        pricing_label_annual: 'Save ~25%',
        pricing_cta_monthly: 'Choose Monthly',
        pricing_cta_6months: 'Get Started',
        pricing_cta_annual: 'Choose Annual',
        pricing_feat_5_campaigns: '5 Active Campaigns',
        pricing_feat_100_campaigns: '100 Active Campaigns',
        pricing_feat_1000_leads: '1,000 Leads/mo',
        pricing_feat_no_branding: 'No Custom Branding',
        pricing_feat_1_credit: '1 Design Credit',
        pricing_feat_6_credits: '6 Design Credits',
        pricing_feat_12_credits: '12 Design Credits',
        pricing_feat_unlimited_campaigns: 'Unlimited Campaigns',
        pricing_feat_10k_leads: '10,000 Leads/mo',
        pricing_feat_remove_branding: 'Remove Branding',
        pricing_feat_priority_support: 'Priority Support',
        pricing_feat_all_pro: 'All Pro Features',
        pricing_feat_unlimited_leads: 'Unlimited Leads',
        pricing_feat_dedicated_manager: 'Dedicated Manager',
        dashboard_stats_credits: 'Design Credits',
        free_trial_title: 'Have questions? Let\'s talk.',
        free_trial_desc: 'Book a quick 15-minute demo. We will show you how it works and manually set you up with a free trial account.',
        start_trial: 'Start Your Free Trial',
        faq_title: 'Frequently Asked Questions',
        faq_subtitle: 'Everything you need to know about The Win Spot.',
        final_cta_title: 'Ready to Gamify Your Growth?',
        final_cta_subtitle: 'Join 1,000+ merchants using The Win Spot to drive record sales.',
        faq_q_1: 'How do you verify WhatsApp numbers are real?',
        faq_a_1: 'We send an OTP (One-Time Password) to the WhatsApp number provided. Users must enter the code to claim their prize, ensuring 100% verified contacts in your database.',
        faq_q_2: 'Do customers need to scan a QR code?',
        faq_a_2: 'No! While QR codes work great in-store, you can also share direct links via social media, email, SMS, or embed the game on your website. Maximum flexibility for maximum reach.',
        faq_q_3: 'How do you prevent fraud and repeat plays?',
        faq_a_3: 'We use advanced device fingerprinting, IP tracking, and cookie-based detection to prevent users from playing multiple times. Each device gets one chance per campaign.',
        faq_q_4: 'Can I customize the game with my brand?',
        faq_a_4: 'Absolutely! Upload your logo, choose your brand colors, customize prize text, and even add your own background images. Your game, your brand identity.',
        faq_q_5: 'Does it support multiple store locations?',
        faq_a_5: 'Yes! Create separate campaigns for each location, or run a unified campaign across all stores. Track performance by location in your analytics dashboard.',
        faq_q_6: 'How do I export my collected leads?',
        faq_a_6: 'Export your leads anytime as a CSV file. You can also integrate directly with popular CRMs and marketing tools via our API or Zapier integration.',
        faq_q_7: 'What are the pricing options and is there a free trial?',
        faq_a_7: 'We offer Monthly, 6-Month, and Annual plans starting at $29/mo. Every new account gets a 7-day free trial with full access to Pro features. No credit card required.',
        faq_q_8: 'Is the Scratch Card game type available?',
        faq_a_8: 'Yes! Scratch Cards are fully available alongside Spin-to-Win. Both game types support full customization and have proven high engagement rates.',
        faq_q_9: 'Are you GDPR compliant? How do you handle consent?',
        faq_a_9: 'We are fully GDPR and CCPA compliant. All players must accept your terms before playing, and we provide data export/deletion tools to honor user requests.',
        faq_q_10: 'How can I get support if I have issues?',
        faq_a_10: 'We offer email support for all plans, with priority support and a dedicated success manager for 6-month and annual subscribers. Average response time is under 4 hours.',
        // Section Labels
        section_label_process: 'Simple 3-Step Process',
        section_label_use_cases: 'Use Cases',
        section_label_testimonials: 'Testimonials',
        section_label_pricing: 'Pricing',
        // Process Section (new)
        process_subtitle: 'From QR code to verified lead — it takes less than 30 seconds.',
        process_step_1_mini_title: 'QR Code / Link',
        process_step_1_mini_desc: 'In-store or online',
        process_step_2_mini_title: 'Spin / Scratch',
        process_step_2_mini_desc: 'Gamified experience',
        process_step_3_mini_title: 'Verified Lead',
        process_step_3_mini_desc: 'WhatsApp confirmed',
        process_cta: 'Start Collecting Leads',
        // Use Cases (new)
        use_case_1_tag: 'Ideal for walk-ins',
        use_case_2_tag: 'Ideal for dine-in',
        use_case_3_tag: 'Ideal for pop-ups',
        use_case_1_prize_1: 'Free Latte',
        use_case_1_prize_2: '10% Off',
        use_case_1_prize_3: 'Buy 1 Get 1',
        use_case_2_prize_1: 'Free Dessert',
        use_case_2_prize_2: '15% Next Visit',
        use_case_2_prize_3: 'VIP Menu',
        use_case_3_prize_1: '20% Off',
        use_case_3_prize_2: 'Free Gift',
        use_case_3_prize_3: 'Store Credit',
        use_case_1_stat: '3.5x growth',
        use_case_1_stat_desc: 'Customer database in 30 days',
        use_case_2_stat: '87% claim rate',
        use_case_2_stat_desc: 'With verified WhatsApp numbers',
        use_case_3_stat: '42% more returns',
        use_case_3_stat_desc: 'Return visits from game players',
        use_cases_stat_1_value: '10+',
        use_cases_stat_1_label: 'Industries served',
        use_cases_stat_2_value: '30s',
        use_cases_stat_2_label: 'Average setup time',
        use_cases_stat_3_value: '89%',
        use_cases_stat_3_label: 'Engagement rate',
        // Testimonials (new)
        testimonials_subtitle: 'Real results from real businesses using our platform.',
        testimonial_1_text: 'We set up a spin-the-wheel campaign for our café launch week. In just 5 days, we collected',
        testimonial_1_highlight: 'over 800 emails',
        testimonial_1_suffix: ' and saw a 40% increase in foot traffic. Customers loved the gamification — it made the whole experience feel exciting and rewarding.',
        testimonial_1_name: 'Sarah Lemoine',
        testimonial_1_role: 'Café Owner · Casablanca',
        testimonial_1_time: '2 weeks ago',
        testimonial_2_text: 'Honestly, I was skeptical at first. But the QR code integration changed everything for our restaurant. Customers scan, play the game right at their table, and we capture their info instantly. Our',
        testimonial_2_highlight: 'Google Reviews went from 45 to 210+',
        testimonial_2_suffix: ' in two months. The ROI speaks for itself.',
        testimonial_2_name: 'Marc Dupont',
        testimonial_2_role: 'Restaurant Owner · Marrakech',
        testimonial_2_time: '1 month ago',
        testimonial_3_text: 'Perfect for our retail pop-up events! Setup took minutes and the branded wheel looked stunning. We gathered',
        testimonial_3_highlight: '1,200+ leads',
        testimonial_3_suffix: ' across three weekend events. Only wish there were more game templates — that\'s my one small request!',
        testimonial_3_name: 'Amina El Fassi',
        testimonial_3_role: 'Marketing Manager · Rabat',
        testimonial_3_time: '3 weeks ago',
        testimonials_aggregate: 'Based on 50+ business reviews',
        // Pricing (new)
        pricing_trust_line: 'No hidden fees · Cancel anytime · Secure checkout',
        pricing_guarantee: '30-day money-back guarantee on all plans',
        pricing_plan_starter: 'Starter',
        pricing_plan_professional: 'Professional',
        pricing_plan_business: 'Business',
        pricing_included: "What's included",
        pricing_everything_pro: 'Everything in Professional, plus',
        pricing_save_detail_6m: '~416 MAD/mo — Save 15%',
        pricing_save_detail_annual: '~375 MAD/mo — Save 25%',
        pricing_feat_qr_gen: 'QR Code Generation',
        pricing_feat_basic_analytics: 'Basic Analytics',
        pricing_feat_email_support: 'Email Support',
        pricing_feat_custom_branding_2: 'Custom Branding',
        pricing_feat_priority_support_2: 'Priority Support',
        pricing_feat_priority_email: 'Priority Email Support',
        pricing_feat_advanced_analytics: 'Advanced Analytics',
        pricing_feat_custom_qr: 'Custom QR Codes',
        pricing_feat_ab_testing: 'A/B Campaign Testing',
        pricing_feat_phone_chat: 'Phone & Chat Support',
        pricing_feat_api_access: 'API Access',
        pricing_feat_white_label: 'White-Label Options',
        pricing_feat_multi_location: 'Multi-Location Support',
        pricing_feat_custom_integrations: 'Custom Integrations',
        pricing_new_badge: 'NEW',
        pricing_per_6months: '/6 months',
        // Flyer Showcase
        showcase_label: 'Experience The Magic',
        showcase_title: 'From Scan To Win',
        showcase_subtitle: 'See how your customers interact with our beautifully designed flyers and seamless gamified experiences.',
        showcase_1_badge: 'Perfume & Cosmetics',
        showcase_1_title: 'Twin Fragrance',
        showcase_1_desc: 'A luxurious golden spin wheel experience that matches the premium branding of the perfume store. Customers scan the beautiful flyer and instantly play to win a special gift.',
        showcase_2_badge: 'Retail & Education',
        showcase_2_title: 'Library El Ihssane',
        showcase_2_desc: 'An engaging digital scratch card that perfectly complements a back-to-school promotional campaign. Simply scan the interactive poster and swipe to reveal the prize.',
        showcase_3_badge: 'Restaurants & Food',
        showcase_3_title: 'Crusty Chicken',
        showcase_3_desc: 'A mouth-watering branded spin wheel that turns hungry customers into returning winners. Scan the QR code on the table tent to win a free side or drink.',
        // Free Trial Form
        ft_title: 'Request Your Free Trial',
        ft_subtitle: 'Fill out the form below and we will set up your gamified campaign.',
        ft_full_name: 'Full Name',
        ft_phone: 'Phone Number / WhatsApp',
        ft_business_name: 'Business Name (Café / Restaurant / Store)',
        ft_city: 'City',
        ft_business_type: 'Business Type',
        ft_type_cafe: 'Café',
        ft_type_restaurant: 'Restaurant',
        ft_type_store: 'Store',
        ft_type_beauty: 'Beauty / Salon',
        ft_type_gym: 'Gym',
        ft_type_other: 'Other',
        ft_type_other_placeholder: 'Please specify your business type',
        ft_biggest_challenge: 'Biggest Challenge',
        ft_chal_retention: 'Customer retention',
        ft_chal_google: 'Google Reviews',
        ft_chal_data: 'Collecting customer data',
        ft_chal_followers: 'Followers',
        ft_chal_other: 'Other',
        ft_chal_other_placeholder: 'Describe your challenge',
        ft_submit: 'Start Your Free Trial',
        ft_submitting: 'Submitting...',
        ft_success: "We'll contact you shortly!",
        ft_error: 'Something went wrong. Please try again.',
        // Advanced Analytics
        analytics_title: 'Advanced Analytics',
        analytics_subtitle: 'Deep insights into your campaign performance',
        analytics_unlock_title: 'Unlock Advanced Analytics',
        analytics_unlock_desc: 'Advanced analytics is available on Growth and Business plans. Upgrade to access detailed play tracking, win/loss ratios, prize distribution, campaign comparison, and more.',
        analytics_upgrade_btn: 'Upgrade Plan',
        analytics_back_btn: 'Back to Dashboard',
        analytics_feat_play: 'Play Tracking',
        analytics_feat_play_desc: 'Plays over time',
        analytics_feat_win: 'Win/Loss Ratios',
        analytics_feat_win_desc: 'Per-campaign breakdown',
        analytics_feat_prize: 'Prize Analytics',
        analytics_feat_prize_desc: 'Distribution charts',
        analytics_total_plays: 'Total Plays',
        analytics_total_plays_desc: 'Game sessions recorded',
        analytics_win_rate: 'Win Rate',
        analytics_win_rate_desc: 'Plays resulting in a win',
        analytics_redemption_rate: 'Redemption Rate',
        analytics_redemption_rate_desc: 'Prizes actually redeemed',
        analytics_email_capture: 'Email Capture',
        analytics_email_capture_desc: 'Leads with email provided',
        analytics_chart_plays: 'Plays Over Time',
        analytics_chart_plays_desc: 'Daily play volume for the selected period',
        analytics_chart_winloss: 'Win vs Loss Breakdown',
        analytics_no_data: 'No data yet',
        analytics_top_campaigns: 'Top Campaigns by Performance',
        analytics_top_campaigns_desc: 'Top 10 campaigns ranked by lead count',
        analytics_no_campaigns: 'No campaign data for this period',
        analytics_table_campaign: 'Campaign',
        analytics_table_views: 'Views',
        analytics_table_plays: 'Plays',
        analytics_table_leads: 'Leads',
        analytics_table_conversion: 'Conversion',
        analytics_table_winrate: 'Win Rate',
        analytics_chart_prize: 'Prize Distribution',
        analytics_chart_prize_desc: 'Top 6 most awarded prizes',
        analytics_game_type: 'Game Type Comparison',
        analytics_game_type_desc: 'Leads split by game type',
        analytics_spin_to_win: 'Spin to Win',
        analytics_scratch_and_win: 'Scratch & Win',
        analytics_loading_chart: 'Loading chart...',
        analytics_range_7d: 'Last 7 days',
        analytics_range_30d: 'Last 30 days',
        analytics_range_90d: 'Last 90 days',
        analytics_range_all: 'All time',
        analytics_wins: 'wins',
        analytics_losses: 'losses',

        // Per-campaign Analytics
        campaign_analytics_back: 'Back to Campaigns',
        campaign_analytics_views: 'Views',
        campaign_analytics_plays: 'Plays',
        campaign_analytics_leads: 'Leads',
        campaign_analytics_win_rate: 'Win Rate',
        campaign_analytics_redemption: 'Redemption',
        campaign_analytics_chart_leads: 'Leads Over Time',
        campaign_analytics_chart_leads_desc: 'Last 30 days',
        campaign_analytics_funnel: 'Conversion Funnel',
        campaign_analytics_funnel_desc: 'From views to redemptions',
        campaign_analytics_prize_dist: 'Prize Distribution',
        campaign_analytics_prize_dist_desc: 'Top prizes awarded',
        campaign_analytics_recent_leads: 'Recent Leads',
        campaign_analytics_recent_leads_desc: 'Last {recentLeads.length} of {totalLeads} total leads',
        campaign_analytics_no_leads: 'No leads captured yet for this campaign',
        campaign_analytics_recent_last: 'Last ',
        campaign_analytics_recent_of: ' of ',
        campaign_analytics_recent_total: ' total leads',
        campaign_analytics_table_phone: 'Phone',
        campaign_analytics_table_prize: 'Prize Won',
        campaign_analytics_table_result: 'Result',
        campaign_analytics_table_redeemed: 'Redeemed',
        campaign_analytics_table_date: 'Date',
        campaign_analytics_badge_won: 'Won',
        campaign_analytics_badge_lost: 'Lost',
        campaign_analytics_badge_yes: 'Yes',
        campaign_analytics_badge_no: 'No',

        // Onboarding Modal
        ob_step1_title: 'Welcome to TheWinSpot',
        ob_step1_text: "You're minutes away from turning every customer into a lead. Let's get you set up.",
        ob_step1_btn: 'Get Started',
        ob_step2_title: 'Make It Yours',
        ob_step2_text: 'Upload your logo, set your colors. Your campaigns should look like you — not us.',
        ob_next: 'Next',
        ob_step3_title: 'Go Live in Minutes',
        ob_step3_text: "Pick a spin wheel or scratch card, set your prizes, and share your QR. That's it.",
        ob_step4_title: "You're All Set",
        ob_step4_text: 'Share your QR code anywhere — print it, post it, send it. Every scan is a potential lead.',
        ob_start_winning: 'Start Winning',
        ob_skip: 'Skip',
        ob_saving: 'Saving...',

        // Pricing
        pricing_downgrade_title: 'Confirm Downgrade',
        pricing_downgrade_desc_part1: 'Are you sure you want to downgrade to ',
        pricing_downgrade_desc_part2: "? You'll lose access to premium features at the end of your current period.",
        pricing_downgrade_cancel: 'Cancel',
        pricing_downgrade_confirm: 'Confirm Downgrade',
        pricing_save_17: 'Save 17%',
        pricing_current_plan: 'Current Plan',
        pricing_upgrade: 'Upgrade to ',
        pricing_downgrade: 'Downgrade to ',
        pricing_choose_growth: 'Choose Growth',
        pricing_get_plan: 'Get ',
        pricing_includes: 'Includes',
        pricing_everything_growth: 'Everything in Growth, plus',
        pricing_soon: 'Soon',

        // Choose Plan
        choose_plan_title: 'One last step before you launch',
        choose_plan_subtitle: 'Pick a paid plan or request a free 7-day trial. Cancel anytime.',
        choose_plan_free_badge: 'Free',
        choose_plan_free_title: '7-Day Free Trial',
        choose_plan_free_desc: 'Try the platform, no card required',
        choose_plan_free_duration: '/ 7 days',
        choose_plan_requesting: 'Requesting...',
        choose_plan_request_btn: 'Request Free Trial',
        choose_plan_includes: 'Includes',
        choose_plan_feat_1: '1 active campaign',
        choose_plan_feat_2: 'QR code generation',
        choose_plan_feat_3: 'Basic analytics',
        choose_plan_feat_4: 'Social gate',
        choose_plan_feat_5: 'Custom branding',
        choose_plan_feat_6: 'Flyer credits',
        choose_plan_footer: 'All prices in MAD. Cancel anytime. No hidden fees.',

        // Campaign Edit / Create
        scratch_card_locked: 'Available on Growth & Business plans',

        // Design Request Tooltip
        design_req_tooltip_loading: 'Loading...',
        design_req_tooltip_credits: 'Request Design ({credits} credit(s) remaining)',
        design_req_tooltip_unlimited: 'Request Design (∞ credits remaining)',
        design_req_tooltip_empty: 'No credits remaining',
        // Plans & Features
        plan_starter: 'Starter',
        plan_growth: 'Growth',
        plan_business: 'Business',
        plan_starter_desc: 'Best for trying things out',
        plan_growth_desc: 'Best for growing businesses',
        plan_business_desc: 'Best for serious users',
        plan_feat_active_5: '5 active campaigns',
        plan_feat_active_20: '20 active campaigns',
        plan_feat_active_unlimited: 'Unlimited campaigns',
        plan_feat_qr: 'QR code generation',
        plan_feat_analytics_basic: 'Basic analytics',
        plan_feat_analytics_adv: 'Advanced analytics',
        plan_feat_analytics_camp: 'Per-campaign analytics',
        plan_feat_social_gate: 'Social gate (IG/Google/TikTok)',
        plan_feat_branding: 'Custom branding',
        plan_feat_white_label: 'White-label option',
        plan_feat_success_mgr: 'Dedicated success manager',
        plan_feat_support_wa: 'Phone & WhatsApp support',
        plan_feat_remove_brand: 'Remove TheWinSpot branding',
        plan_feat_credits_1: '1 flyer credit/year',
        plan_feat_credits_4: '4 flyer credits/year',
        plan_feat_credits_10: '10 flyer credits/year',
        plan_badge_popular: 'Most Popular',
        pricing_monthly: 'Monthly',
        pricing_yearly: 'Yearly',
        pricing_billed_as: 'Billed as ',
        pricing_per_year: ' MAD/year',
        pricing_toast_success: 'Plan updated successfully!',
        pricing_toast_error: 'Failed to update plan',
        pricing_per_month: '/month',
        pricing_everything_starter: 'Everything in Starter, plus',
        settings_placeholder_email: "you@example.com",
        settings_placeholder_phone: "Phone Number",
        settings_placeholder_company: "Your Business Name",
        requests_dialog_yes_cancel: "Yes, Cancel Request",
        requests_dialog_keep: "No, Keep Request",
        requests_dialog_refund_note: "Your design credit will be immediately refunded to your account.",
        requests_dialog_desc: "This will cancel your professional flyer design request. You cannot undo this action.",
        requests_dialog_title: "Are you absolutely sure?",
        requests_file_unavailable: "File unavailable",
        requests_action_download: "Download PDF",
        requests_action_cancel: "Cancel Request",
        requests_table_final_design: "Final Design",
        requests_table_submitted: "Submitted",
        requests_table_status: "Status",
        requests_table_domain: "Business Domain",
        requests_table_campaign: "Campaign",
        requests_view_campaigns_btn: "View Campaigns",
        requests_empty_desc: "Need a beautiful professional flyer design for your campaigns? Request one using your design credits inside the Campaigns tab.",
        requests_empty_title: "No design requests yet",
        requests_subtitle: "Manage your professional flyer design requests and download completed PDFs.",
        requests_title: "Design Requests",
        requests_toast_cancel_failed: "Failed to cancel request: ",
        requests_toast_cancelled: "Request cancelled successfully!",
        requests_status_unknown: "Unknown",
        requests_status_cancelled: "Cancelled",
        requests_status_rejected: "Rejected",
        requests_status_completed: "Completed",
        requests_status_working: "In Progress",
        requests_status_pending: "Pending",
        requests_toast_load_failed: "Failed to load design requests.",
        branding_delete_warning_desc: "Deleting will detach this preset from the above campaigns. They will keep their current branding data.",
        branding_delete_warning: "⚠️ This preset is used in {count} campaign{plural}:",
        branding_color_accent_title: "Accent",
        branding_color_secondary_title: "Secondary",
        branding_color_primary_title: "Primary",
        branding_color_suffix: "color",
        branding_colors_suffix: "colors",
        branding_checking_usage: "Checking usage...",
        branding_delete_detach: "Delete & Detach",
        bg_preset_target: "Target Style",
        bg_preset_restaurant: "Fine Dining",
        bg_preset_play_2: "Playful 2",
        bg_preset_play_1: "Playful 1",
        bg_preset_pizza: "Pizza Place",
        bg_preset_gym_4: "Fitness Gym 4",
        bg_preset_gym_3: "Fitness Gym 3",
        bg_preset_gym_2: "Fitness Gym 2",
        bg_preset_gym_1: "Fitness Gym 1",
        bg_preset_coffee_2: "Coffee Shop 2",
        bg_preset_coffee_1: "Coffee Shop 1",
        bg_preset_cakes: "Sweet Cakes",
        bg_preset_burger: "Burger Joint",
        bg_preset_barber_3: "Barber Shop 3",
        bg_preset_barber_2: "Barber Shop 2",
        bg_preset_barber_1: "Barber Shop 1",
        category_other: "Other",
        category_play: "Playful",
        category_gym: "Gym",
        category_coffee: "Coffee",
        category_barber: "Barber",
        category_food: "Food",
        create_preview_using_logo_desc: "This logo will be used for your design.",
        create_preview_using_logo: "Using Campaign Logo",
        create_preview_scratch: "SCRATCH",
        create_preview_win: "Win!",
        create_preview_live: "Live Preview",
        create_social_lock: "Upgrade to remove",
        create_social_tiktok: "requireTiktok",
        create_social_google: "requireGoogle",
        create_social_instagram: "requireInstagram",
        create_bg_limits: "PNG, JPG (5MB)",
        create_bg_preview: "Background preview",
        create_bg_none: "None",
        create_bg_category: "Choose category",
        create_bg_upload: "Upload Custom",
        create_bg_library: "Library",
        create_custom_optional: "Optional",
        create_custom_accent: "Accent Color",
        create_custom_secondary: "Secondary Color",
        create_custom_primary: "Primary Color",
        create_custom_logo_limits: "PNG, JPG up to 2MB",
        create_custom_logo_upload: "Upload your logo",
        create_custom_logo: "Logo",
        create_preset_choose: "Choose a preset",
        create_preset_empty_desc: "Create one in the Branding page first, or use Custom Branding.",
        create_preset_empty_title: "No brand presets found.",
        create_growth_business_only_toast: "Scratch Card is available on Growth & Business plans.",
        create_growth_business_only: "Available on Growth & Business plans",
        create_toast_create_failed: "Error creating campaign: ",
        create_toast_launched: "Campaign Launched!",
        create_toast_prizes_min: "Please add at least 2 prizes",
        create_toast_enter_name: "Please enter a campaign name",
        create_toast_bg_upload_failed: "Failed to upload background: ",
        create_toast_bg_invalid: "Please upload a valid image file",
        create_toast_bg_limit: "Background image must be less than 5MB",
        create_toast_try_again_buffer: "Please add a \\\"Try Again\\\" buffer option",
        create_toast_prize_percentage: "All prizes must have a valid percentage (0-100)",
        create_toast_prize_name: "All prizes must have a name",
        create_toast_upload_failed: "Failed to upload logo: ",
        create_toast_size_limit: "File size must be less than 2MB",
        campaigns_form_no_credits: "No credits remaining.",
        campaigns_form_submit: "Submit Request (1 Credit)",
        campaigns_form_notes_placeholder: "Any special requests, colors, text to include...",
        campaigns_form_notes: "Additional Notes (optional)",
        campaigns_form_domain_specify: "Specify your business type...",
        campaigns_form_domain_placeholder: "Select your business type",
        campaigns_form_domain: "Business Domain *",
        campaigns_form_logo_limits: "PNG, JPG, or SVG. Max 5MB.",
        campaigns_form_diff_logo: "Use a different logo",
        campaigns_form_using_logo_desc: "This logo will be used for your design.",
        campaigns_form_using_logo: "Using Campaign Logo",
        campaigns_form_logo: "Logo",
        campaigns_form_title: "Request Professional Design",
        campaigns_assets_flyer_no_credits: "No credits left. Contact admin to get more.",
        campaigns_assets_flyer_req_btn: "Request Design (1 Credit)",
        campaigns_assets_flyer_submitting: "Submitting...",
        campaigns_assets_flyer_success_desc: "We'll email you the PDF within 24-48 hours.",
        campaigns_assets_flyer_success: "Request Sent!",
        campaigns_assets_flyer_desc: "Need a professional flyer for your campaign? We'll design a beautiful PDF for you.",
        campaigns_assets_flyer_unlimited: "Unlimited credits",
        campaigns_assets_flyer_title: "Professional Flyer Design",
        campaigns_assets_link_title: "Direct Link",
        campaigns_assets_qr_download: "Download QR Code",
        campaigns_assets_qr_title: "QR Code",
        campaigns_assets_title: "Campaign Assets",
        campaigns_toast_autopause_failed: "Failed to auto-pause campaign for editing",
        campaigns_pause_dialog_btn: "Pause & Continue",
        campaigns_pause_dialog_cancel: "Cancel",
        campaigns_pause_dialog_desc: "You cannot edit an active campaign. Would you like to pause it now so you can make changes? You can resume it once you're done.",
        campaigns_pause_dialog_title: "Pause Campaign to Edit",
        campaigns_delete_dialog_btn: "Delete Campaign",
        campaigns_delete_dialog_cancel: "Cancel",
        campaigns_delete_dialog_desc: "This will delete the game and all associated leads. This action cannot be undone.",
        campaigns_delete_dialog_title: "Are you sure?",
        campaigns_edit_dialog_save: "Save Changes",
        campaigns_edit_dialog_cancel: "Cancel",
        campaigns_edit_dialog_label: "Campaign Name",
        campaigns_edit_dialog_desc: "Enter a new name for your campaign.",
        campaigns_edit_dialog_title: "Edit Campaign Name",
        campaigns_dropdown_delete: "Delete",
        campaigns_dropdown_resume: "Resume Campaign",
        campaigns_dropdown_pause: "Pause Campaign",
        campaigns_dropdown_edit: "Edit Campaign",
        campaigns_dropdown_no_credits: "No credits",
        campaigns_dropdown_req_design: "Request Design",
        campaigns_dropdown_view_assets: "View Assets",
        campaigns_credits_none: "No credits remaining",
        campaigns_credits_remaining: "Request Design ({credits} credits remaining)",
        campaigns_credit_remaining: "Request Design ({credits} credit remaining)",
        campaigns_credits_loading: "Loading...",
        campaigns_toast_req_failed: "Failed to submit design request: ",
        campaigns_toast_req_submitted: "Design request submitted!",
        campaigns_toast_specify_domain: "Please specify your business domain.",
        campaigns_toast_select_domain: "Please select a business domain.",
        campaigns_toast_qr_downloaded: "QR Code downloaded!",
        campaigns_toast_copied: "Link copied to clipboard!",
        campaigns_toast_delete_failed: "Failed to delete campaign",
        campaigns_toast_deleted: "Campaign deleted",
        campaigns_toast_rename_failed: "Failed to rename campaign",
        campaigns_toast_renamed: "Campaign renamed",
        campaigns_toast_status_failed: "Failed to update status",
        campaigns_paused_word: "paused",
        campaigns_resumed: "resumed",
        campaigns_toast_status_updated: "Campaign {status}",
        campaigns_status_badge_draft: "Draft",
        campaigns_status_paused: "Paused",
        campaigns_status_active: "Active",
        domain_other: "Other",
        domain_real_estate: "Real Estate",
        domain_fitness: "Fitness",
        domain_beauty: "Beauty / Spa",
        domain_retail: "Retail",
        domain_cafe: "Café",
        domain_restaurant: "Restaurant",
        something_went_wrong: "Something went wrong. Please try again.",
        choose_plan_failed_request_trial: "Failed to request trial",
        choose_plan_trial_activated: "Trial activated!",
        choose_plan_request_received: "Request received",
        campaigns_status_draft: "Draft",
        campaign_analytics_edit: "Edit Campaign",
        dashboard_loading_chart: "Loading chart...",
        dashboard_leads_views_ratio: "Leads / Views",
        dashboard_lead_captured: "Lead captured",
        leads_of: "of",
        leads_loading: "Loading",
        leads_load_more: "Load more",
        settings_cancel: "Cancel",
        settings_edit: "Edit",
        settings_email_reverify: "Changing your email requires re-verification.",
        settings_current_plan: "Current Plan",
        settings_inactive: "Inactive",
        settings_expires: "Expires",
        settings_renews: "Renews",
        settings_in_days: "in {days} days",
        settings_expired: "Expired",
        settings_upgrade_plan: "Upgrade Plan",
        settings_manage_sub: "Manage Subscription",
        settings_need_higher_limits: "Need higher limits? Contact support to upgrade your plan.",
        settings_delete_desc: "Permanently delete your account and all associated data. This action cannot be undone.",
        settings_delete_dialog_title: "Delete Account",
        settings_delete_dialog_desc: "This action cannot be undone. This will permanently delete your account and remove your data from our servers.",
        settings_delete_type_confirm: "Please type {deleteText} to confirm.",
        settings_delete_placeholder: "Type DELETE",
        settings_delete_btn_confirm: "Permanently Delete",
        settings_toast_invalid_email: "Please enter a valid email address",
        settings_toast_verification_sent: "Verification link sent to new email.",
        settings_toast_save_failed: "Failed to save profile",
        settings_toast_save_success: "Profile saved successfully",
        settings_toast_fill_passwords: "Please fill in all password fields.",
        settings_toast_pass_short: "New password must be at least 6 characters.",
        settings_toast_pass_mismatch: "New passwords do not match.",
        settings_toast_pass_success: "Password updated successfully",
        settings_toast_pass_failed: "Failed to change password",
        settings_toast_delete_success: "Account deleted successfully.",
        settings_toast_delete_failed: "Failed to delete account",
        branding_click_upload: "Click to upload logo",
        branding_upload_limits: "PNG, JPG up to 2MB",
        branding_optional: "Optional",
        branding_toast_load_failed: "Failed to load brand presets",
        branding_toast_size_limit: "File size must be less than 2MB",
        branding_toast_upload_failed: "Failed to upload logo:",
        branding_toast_enter_name: "Please enter a preset name",
        branding_toast_primary_required: "Primary color is required",
        branding_toast_create_failed: "Failed to create preset:",
        branding_toast_delete_failed: "Failed to delete preset",
        branding_saving: "Saving...",
        branding_uploading: "Uploading...",
        branding_cancel: "Cancel",
        auth_back_to_home: "Back to home",
        auth_welcome_back: "Welcome Back",
        auth_sign_in_desc: "Sign in to access your dashboard",
        auth_email: "Email Address",
        auth_password: "Password",
        auth_password_placeholder: "Enter your password",
        auth_remember_me: "Remember me",
        auth_signing_in: "Signing in...",
        auth_sign_in: "Sign In",
        auth_or: "or",
        auth_dont_have_account: "Don't have an account? Register",
        auth_all_rights_reserved: "All rights reserved.",
        auth_create_account_title: "Create Your Account",
        auth_get_started: "Get started with The Win Spot",
        auth_business_name: "Business Name",
        auth_business_placeholder: "Your Business Name",
        auth_confirm_password: "Confirm Password",
        auth_confirm_placeholder: "Repeat your password",
        auth_creating_account: "Creating Account...",
        auth_create_account: "Create Account",
        auth_already_have_account: "Already have an account? Login",
        auth_validation_mismatch: "Passwords do not match.",
        auth_validation_short: "Password must be at least 6 characters.",
        auth_placeholder_email: "you@example.com",
        auth_placeholder_min_chars: "Min 6 characters",
        ft_back: "Back",
        ft_return_home: "Return to Home",
        prize_mgr_desc: "Set the chance for each prize. Try Again fills the rest automatically.",
        prize_mgr_game_config: "Game Configuration",
        prize_mgr_wheel_slices: "Wheel Slices",
        prize_mgr_slices: "Slices",
        prize_mgr_prizes_label: "Prizes",
        prize_mgr_prizes_count: "prizes",
        prize_mgr_prize_number: "Prize",
        prize_mgr_total_warning: "must be under 100% so Try Again has at least 1%.",
        checkout_btn_loading: "Loading...",
        checkout_btn_config_error: "Checkout configuration error. Please contact support.",
        checkout_btn_error: "Checkout error:",
        play_campaign_paused: "Campaign Paused",
        play_campaign_paused_desc: "This campaign is currently paused. Please check back later.",
        play_campaign_inactive: "Campaign Inactive",
        play_campaign_inactive_desc: "This campaign is temporarily inactive because the subscription has expired or is paused.",
        play_game_not_found: "Game Not Found",
        play_game_not_found_desc: "The campaign you are looking for does not exist or has ended.",
        play_error_title: "Oops! Something went wrong",
        play_error_desc: "Play page error:",
        play_error_retry: "Try Again",
        play_spin_to_win: "Spin the wheel to win amazing prizes!",
        play_scratch_to_win: "Scratch the card to reveal your prize!",
        play_spin_now: "SPIN NOW",
        play_scratch_me: "SCRATCH ME",
        play_coming_soon: "Scratch Card Feature Coming Soon",
        play_loading: "Loading game...",
        play_win_code_ready: "Your win code is ready:",
        play_prev_code: "Your previously claimed code:",
        play_already_won: "Already Won",
        play_already_played: "Already Played",
        play_better_luck: "Better Luck Next Time!",
        play_used_daily: "You have used your daily spin. Better luck next time!",
        play_didnt_win: "Unfortunately, you didn't win this time. Thanks for playing!",
        play_mabrouk: "Mabrouk!",
        play_scratch_fail_cover: "Failed to load scratch cover.",
        play_scratch_shimmer: "Loading...",
        play_scratch_silver_foil: "Scratch the silver foil to reveal your prize!",
        play_scratch_won_desc: "You won! Claim your prize below.",
        play_scratch_lose_desc: "Better luck next time!",
        play_sg_unlocked: "Unlocked! 🎉",
        play_sg_title: "Unlock Your Chance to Win!",
        play_sg_ready: "Get ready to play...",
        play_sg_action_prefix: "Complete the actions below to play",
        play_sg_unlock_btn: "Complete actions to unlock",
        play_st_unlocked: "Reward Unlocked! 🎉",
        play_st_title: "Unlock Your Reward",
        play_st_desc: "Complete the tasks below to claim your prize.",
        play_st_ready: "Get ready to claim your prize!",
        play_st_unlock_btn: "Complete actions to unlock reward",
        play_sv_verifying: "Verifying...",
        play_sv_opening: "Opening {platformName}...",
        play_sv_waiting: "Waiting for your {actionVerb}...",
        play_sv_verifying_platform: "Verifying with {platformName}...",
        play_sv_confirmed_google: "Google Maps visit confirmed!",
        play_sv_confirmed_follow: "{platformName} follow confirmed!",
        play_sv_action_instagram: "Follow us on Instagram",
        play_sv_action_tiktok: "Follow us on TikTok",
        play_sv_action_google: "Rate us 5 Stars",
        play_sv_instagram: "Instagram",
        play_sv_tiktok: "TikTok",
        play_sv_google: "Google Maps",
        play_req_whatsapp: "WhatsApp Number to Claim",
        play_req_consent: "I consent to receive updates",
        play_req_phone_placeholder: "06xxxxxxxx or +212xxxxxxxx",
        play_req_title: "Enter Your Details to Play",
        play_req_desc: "We need your WhatsApp number to send you your prize if you win!",
        play_req_invalid_phone: "Enter a valid Moroccan number (06/07/05)",
        play_req_submit_btn: "Start Playing",
        play_win_claim_btn: "Claim My Prize",
        play_win_toast_already_claimed: "You have already claimed a prize from this campaign.",
        play_win_toast_failed: "Failed to claim prize. Please try again.",
        play_win_enter_phone: "Enter your phone number to reveal your prize code!",
        play_btn_close: "Close",
        play_btn_continue: "Continue",
        play_so_close: "So Close!",
        play_btn_spin_again: "Spin Again",
        play_scratch_tap_reveal: "Can't scratch? Tap to reveal instantly",
        play_scratch_revealed: "revealed",
        play_congrats: "🎊 Congratulations! 🎊",
        play_verified: "Verified!",
        play_unlocking: "Unlocking...",
        play_success: "Success!",
        play_sv_action_google_maps: "Visit us on Google Maps",
        play_sv_action_review: "review",
        play_sv_action_follow: "follow",
        play_win_try_again_desc: "Don't give up – try again for a chance to win!",
        play_win_you_won: "You won {prizeName}",
        play_win_screenshot_warning: "📣 Important: Take a screenshot or copy this code before closing! Show it to the staff to claim your prize.",
        play_win_saved_code_btn: "I've Saved My Code",
        play_win_phone_placeholder: "612 34 56 78",
        play_win_invalid_phone: "Enter a valid phone number",
        play_win_consent_label: "I agree to the terms and conditions and promotional messages. I can unsubscribe at any time.",
        play_win_claiming: "Claiming...",
        play_spin_center: "SPIN",
        play_you_won_lbl: "You won:",
        play_back_to_home_btn: "Back to Home",
        play_welcome_back_title: "Welcome Back!",
        play_show_to_staff: "Show this code to the staff to claim your prize.",
        checkout_choose_plan: "Choose Your Plan",
        checkout_plan_starter: "Starter Plan",
        checkout_plan_standard: "Standard Plan",
        checkout_plan_premium: "Premium Plan",
        checkout_monthly: "Monthly",
        checkout_yearly: "Yearly",
        checkout_save_17: "Save 17%",
        checkout_select_payment: "Select Payment Method",
        checkout_secured_info: "All your information will be secured and protected",
        checkout_method_card: "Credit / Debit Card",
        checkout_method_cih: "CIH Bank (Transfer)",
        checkout_method_attijari: "Attijari Bank (Transfer)",
        checkout_method_agent: "Call an agent (WhatsApp)",
        checkout_btn_confirm: "Confirm and proceed",
        checkout_btn_back_methods: "Back to methods",
        checkout_steps_title: "Here are the steps to follow:",
        checkout_step_open_app: "1- Open {bankName} mobile app on your device",
        checkout_step_add_beneficiary: "2- Add this beneficiary:",
        checkout_acc_number: "Account Number (Same Bank)",
        checkout_copy: "Copy",
        checkout_full_rib: "Full RIB (Other Banks)",
        checkout_beneficiary_name: "3- Name of beneficiary :",
        checkout_deposit_amount: "4- Enter the amount you need to deposit :",
        checkout_motif_title: "5- In the motif write down this:",
        checkout_motif_warning: "Include this exact code so we can verify your transfer quickly.",
        checkout_btn_done: "Done",
        checkout_btn_back_instructions: "Back to instructions",
        checkout_thank_you: "Thank you for your payment",
        checkout_upload_receipt_desc: "You've completed your payment, please upload your receipt to start the service.",
        checkout_upload_receipt_title: "Upload your receipt",
        checkout_upload_limits: "Accepted formats: JPG, PNG, GIF, PDF (max 5MB)",
        checkout_uploading: "Uploading...",
        checkout_btn_submit_receipt: "Submit Receipt",
        checkout_success_title: "Receipt Submitted!",
        checkout_success_desc: "Thank you! We've received your receipt and our team will verify your transfer shortly. Your account limits will be activated instantly upon approval.",
        checkout_order_ref: "Order Reference:",
        checkout_payment_method: "Payment Method:",
        checkout_amount: "Amount:",
        checkout_btn_dashboard: "Go to Dashboard",
        checkout_toast_billing_err: "Billing configuration error.",
        checkout_toast_link_failed: "Failed to generate checkout link.",
        checkout_toast_size_limit: "File size exceeds 5MB limit.",
        checkout_toast_select_receipt: "Please select a receipt file to upload.",
        checkout_toast_upload_success: "Receipt uploaded successfully!",
        checkout_toast_copied_acc: "Account number copied!",
        checkout_toast_copied_rib: "Full RIB copied!",
        checkout_toast_copied_ref: "Reference code copied!",
        settings_scheduled_change: "Scheduled Plan Change",
        settings_scheduled_change_desc: "Your plan is scheduled to switch to {planName} at the end of your current cycle. If you need it immediately (ASAP), contact us on WhatsApp to activate it now.",
        settings_btn_activate_wa: "Activate ASAP via WhatsApp",
        settings_manage_sub_desc: "Since you paid via bank transfer, managing or cancelling your subscription is handled manually. Please contact us on WhatsApp to request any changes.",
        settings_btn_contact_wa: "Contact on WhatsApp",
        pricing_toast_bank_transfer_switch: "Your plan has been updated. Since you paid via bank transfer, please contact support if you need a refund or proration.",
        pricing_toast_scheduled_switch: "Your plan upgrade is scheduled for your next renewal. If you need it immediately, contact support to activate it ASAP!",
        settings_wa_change_msg: "Hi, I'd like to activate my scheduled plan change to {planName} immediately. Can you help?",
        settings_wa_manage_msg: "Hi, I'd like to manage my subscription (paid via bank transfer). Can you help?",
        checkout_wa_message: "Hi, I'm interested in the {planName} plan ({cycle}) at {price} MAD. I'd like to pay via cash agent. Can you help?",

    },
    fr: {
        "choosePlan.paused.subtitle": "Votre abonnement a expiré. Choisissez un forfait ci-dessous pour réactiver votre compte.",
        "choosePlan.paused.title": "Votre compte est suspendu",
        dashboard: 'Tableau de bord',
        campaigns: 'Campagnes',
        settings: 'Paramètres',
        create_new: 'Créer nouveau',
        logout: 'Se déconnecter',
        welcome: 'Bienvenue',
        // Navigation
        nav_features: 'Fonctionnalités',
        nav_how_it_works: 'Comment ça marche',
        nav_pricing: 'Tarifs',
        nav_faq: 'FAQ',
        get_started: 'C\'est parti',
        nav_login: 'Connexion',
        // Dashboard
        nav_dashboard: 'Vue d\'ensemble',
        nav_create: 'Créer une campagne',
        nav_campaigns: 'Mes Campagnes',
        nav_settings: 'Paramètres',
        nav_leads: 'Prospects',
        nav_branding: 'Identité Visuelle',
        nav_requests: 'Demandes de Design',
        dashboard_welcome: 'Vue d\'ensemble',
        // Create Campaign
        create_campaign_title: 'Créer une Nouvelle Campagne',
        create_live_preview: 'Aperçu en direct',
        create_action_launch: 'Lancer la Campagne',
        create_status_launching: 'Lancement en cours...',
        create_status_uploading_logo: 'Chargement du Logo...',
        create_status_uploading_bg: 'Chargement de l\'Arrière-plan...',
        create_powered_by: 'Propulsé par The Win Spot',
        create_campaign_name_label: 'Nom de la Campagne',
        create_campaign_name_placeholder: 'ex. : Grand Jeu d\'Été',
        create_game_selection_title: 'Choisissez Votre Jeu',
        create_branding_title: 'Identité Visuelle',
        create_branding_desc: 'Personnalisez l\'apparence de votre jeu.',
        create_branding_preset: 'Choisir un Thème',
        create_branding_custom: 'Design Sur Mesure',
        create_background_title: 'Arrière-plan du Jeu',
        create_background_desc: 'Sélectionnez une image de fond pour votre écran.',
        create_prizes_title: 'Gestion des Cadeaux',
        create_prizes_desc: 'Ajustez les probabilités pour chaque cadeau.',
        create_social_requirements_title: 'Conditions de Participation',
        create_social_requirements_desc: 'Demandez à vos clients de vous suivre avant de jouer.',
        prize_try_again: 'Réessayez',
        game_spin_title: 'Roue de la Fortune',
        game_spin_desc: 'Le grand classique pour un maximum d\'engagement.',
        game_scratch_title: 'Cartes à Gratter',
        game_scratch_desc: 'L\'excitation de la révélation immédiate.',
        select_brand_preset: 'Sélectionner un Thème',
        upload_custom: 'Télécharger une image',
        library: 'Bibliothèque',
        preview_title: 'Votre Campagne',
        spin_button: 'TOURNER',
        add_prize: 'Ajouter un Cadeau',
        add_try_again: 'Ajouter l\'option "Perdu"',
        total_weight: 'Allocation Totale',
        // Campaigns Page
        campaigns_title: 'Mes Campagnes',
        campaigns_subtitle: 'Gérez et analysez vos campagnes interactives.',
        campaigns_new_button: 'Nouvelle Campagne',
        campaigns_empty_title: 'Aucune campagne pour le moment',
        campaigns_empty_desc: 'Lancez votre première campagne pour commencer à récolter des contacts.',
        campaigns_table_name: 'Nom',
        campaigns_table_type: 'Type',
        campaigns_table_status: 'Statut',
        campaigns_table_leads: 'Prospects',
        campaigns_table_created: 'Créé le',
        campaigns_table_actions: 'Actions',
        // Leads Page
        leads_title: 'Gestion des Contacts',
        leads_subtitle: 'prospects générés',
        leads_export_button: 'Exporter en CSV',
        leads_search_placeholder: 'Chercher un numéro...',
        leads_filter_game: 'Filtrer par Jeu',
        leads_filter_all: 'Tous les Jeux',
        leads_table_phone: 'Téléphone',
        leads_table_prize: 'Cadeau Gagné',
        leads_toast_no_leads: 'Aucun contact à exporter',
        leads_toast_exported: 'Fichier CSV exporté avec succès',
        leads_table_game: 'Jeu Utilisé',
        leads_table_date: 'Date',
        leads_empty_title: 'Aucun contact trouvé',
        leads_empty_desc: 'Partagez votre jeu pour commencer à capturer des leads.',
        // Branding Page
        branding_title_page: 'Vos Thèmes',
        branding_subtitle_page: 'Créez et gérez l\'identité visuelle de vos campagnes.',
        branding_create_button: 'Créer un Thème',
        branding_empty_title: 'Aucun thème enregistré',
        branding_empty_desc: 'Créez votre premier thème avec vos couleurs et votre logo.',
        branding_dialog_title: 'Nouveau Thème Visuel',
        branding_dialog_desc: 'Ajoutez votre logo et choisissez jusqu\'à 3 couleurs.',
        branding_form_name_label: 'Nom du Thème',
        branding_form_name_placeholder: 'ex. : Couleurs Restaurant',
        branding_form_logo_label: 'Logo',
        branding_form_colors_label: 'Couleurs (3 max)',
        branding_form_primary_label: 'Couleur Principale',
        branding_form_secondary_label: 'Couleur Secondaire',
        branding_form_accent_label: 'Couleur d\'Accentuation',
        branding_preview_title: 'Aperçu',
        branding_delete_dialog_title: 'Supprimer ce thème ?',
        branding_delete_dialog_desc: '"{name}" sera définitivement supprimé. Cette action est irréversible.',
        branding_delete_confirm: 'Supprimer',
        branding_toast_created: 'Thème visuel créé !',
        branding_toast_deleted: 'Thème supprimé',
        // Dashboard Overview
        dashboard_stats_leads: 'Total des Contacts',
        dashboard_stats_active: 'Campagnes Actives',
        dashboard_stats_views: 'Total des Vues',
        dashboard_stats_conversion: 'Taux de Conversion',
        dashboard_quick_actions: 'Actions Rapides',
        dashboard_qa_create_title: 'Créer une Campagne',
        dashboard_qa_create_desc: 'Lancer un nouveau jeu marketing',
        dashboard_qa_branding_title: 'Identité Visuelle',
        dashboard_qa_branding_desc: 'Personnaliser vos thèmes',
        dashboard_qa_leads_title: 'Voir les Contacts',
        dashboard_qa_leads_desc: 'Gérer et exporter vos leads',
        dashboard_chart_leads: 'Évolution des Prospects',
        dashboard_chart_leads_desc: 'Les 30 derniers jours',
        dashboard_top_campaigns: 'Top Campagnes',
        dashboard_recent_activity: 'Activité Récente',
        dashboard_no_activity: 'Rien à signaler pour le moment. Vos prospects s\'afficheront ici.',
        dashboard_no_data: 'Aucune donnée disponible',
        // Settings Page
        settings_title: 'Paramètres du Compte',
        settings_subtitle: 'Gérez votre profil, votre sécurité et votre abonnement.',
        settings_profile_title: 'Profil',
        settings_profile_desc: 'Informations de votre entreprise',
        settings_business_name: 'Nom de l\'Établissement',
        settings_phone: 'Numéro de Téléphone',
        settings_email: 'Adresse Email',
        settings_save_button: 'Enregistrer',
        settings_security_title: 'Sécurité',
        settings_security_desc: 'Gérer votre mot de passe',
        settings_current_password: 'Mot de passe actuel',
        settings_new_password: 'Nouveau mot de passe',
        settings_confirm_password: 'Confirmer le mot de passe',
        settings_change_password: 'Mettre à jour',
        settings_subscription_title: 'Abonnement',
        settings_subscription_desc: 'Gérer votre forfait et facturation',
        settings_danger_zone: 'Zone de Danger',
        settings_delete_account: 'Supprimer mon compte',
        // Hero
        hero_badge: 'Démo en direct disponible',
        hero_title_1: 'Multipliez vos prospects grâce aux',
        hero_title_highlight: 'Campagnes Gamifiées.',
        hero_subtitle: 'Transformez vos visiteurs passifs en vrais clients. Créez des jeux captivants (Roue de la Fortune, Cartes à Gratter) en quelques secondes.',
        hero_cta_plans: 'Voir nos Offres',
        hero_cta_demo: 'Voir la Démo',
        hero_watch_demo: 'Découvrez comment ça marche',
        hero_trust_badge: 'Plus de 1 000 commerçants boostent déjà leurs ventes avec nous',
        hero_stat_1: '89% d\'engagement',
        hero_stat_2: '3,5x plus de leads',
        hero_stat_3: '30s pour se lancer',
        // Sections
        trusted_by: 'Ils nous font confiance pour leur croissance',
        features_title: 'Arrêtez de perdre 98% de votre trafic.',
        features_desc: 'Les pop-ups traditionnels sont ignorés. La gamification change la donne : elle transforme vos simples visiteurs en participants enthousiastes qui partagent volontiers leur numéro WhatsApp pour tenter de gagner.',
        features_list_1: 'Multipliez vos taux de conversion par 3 ou 4',
        features_list_2: 'Collectez des numéros WhatsApp 100% vérifiés',
        features_list_3: 'Boostez l\'engagement client instantanément',
        features_label: 'Le Vrai Problème',
        features_without_title: 'Sans The Win Spot',
        features_without_1: '~2% de conversion seulement',
        features_without_2: 'Formulaires ignorés',
        features_without_3: 'Visiteurs perdus à jamais',
        features_with_title: 'Avec The Win Spot',
        features_with_1: '+12% de conversion',
        features_with_2: 'Engagement par le jeu',
        features_with_3: 'Numéros WhatsApp vérifiés',
        features_stat_number: '98%',
        features_stat_label: 'de vos visiteurs repartent sans laisser de contact',
        process_title: 'Comment Ça Marche ?',
        process_step_1_title: 'Scanner ou Cliquer',
        process_step_1_desc: 'Votre client scanne un QR code sur place ou clique sur un lien en ligne. Pas besoin d\'application !',
        process_step_2_title: 'Jouer et Gagner',
        process_step_2_desc: 'Il tourne la roue ou gratte une carte pour remporter un cadeau. Fun et engagement immédiats.',
        process_step_3_title: 'Vérifier et Collecter',
        process_step_3_desc: 'Pour recevoir son cadeau, le client valide son numéro WhatsApp avec un code OTP. Vous gagnez un vrai prospect.',
        use_cases_title: 'Pensé Pour Votre Business',
        use_cases_subtitle: 'Découvrez comment des établissements comme le vôtre utilisent le jeu pour exploser leurs ventes.',
        use_case_1_title: 'Cafés & Salons de Thé',
        use_case_1_desc: 'Transformez chaque pause-café en opportunité. Offrez une boisson ou une réduction via un mini-jeu addictif.',
        use_case_1_outcome: 'Base de données clients multipliée par 3,5 en moyenne sur 30 jours.',
        use_case_2_title: 'Restaurants',
        use_case_2_desc: 'Captez l\'attention avant l\'addition. Faites tourner la roue pour un dessert offert ou une réduc sur la prochaine visite.',
        use_case_2_outcome: '87% de taux de réclamation des cadeaux avec des numéros vérifiés.',
        use_case_3_title: 'Boutiques & Retail',
        use_case_3_desc: 'Changez les simples curieux en acheteurs. Ajoutez du fun à l\'expérience shopping avec des gains immédiats.',
        use_case_3_outcome: 'Taux de retour en boutique en hausse de 42% chez les joueurs.',
        testimonials_title: 'Des Marques Qui Montent',
        testimonial_text: '"Cet outil a complètement transformé notre acquisition client. Notre base a augmenté de 500% en un mois !"',
        testimonial_author: 'Sarah Jenkins',
        testimonial_role: 'Directrice Marketing',
        pricing_title: 'Des Tarifs Simples et Transparents',
        pricing_subtitle: 'Choisissez l\'offre qui correspond à vos ambitions.',
        pricing_6months: '6 Mois',
        pricing_annual: 'Annuel',
        pricing_most_popular: 'Le Plus Populaire',
        pricing_save_20: 'Économisez 20% tout de suite',
        pricing_billed_annually: 'Facturé annuellement',
        pricing_desc_monthly: 'Idéal pour tester l\'outil.',
        pricing_desc_6months: 'Le meilleur choix pour des campagnes ciblées.',
        pricing_desc_annual: 'Pour les pros qui voient grand.',
        pricing_label_6months: 'Économisez ~15%',
        pricing_label_annual: 'Économisez ~25%',
        pricing_cta_monthly: 'Choisir l\'offre Mensuelle',
        pricing_cta_6months: 'Je me lance',
        pricing_cta_annual: 'Choisir l\'offre Annuelle',
        pricing_feat_5_campaigns: '5 Campagnes Actives',
        pricing_feat_100_campaigns: '100 Campagnes Actives',
        pricing_feat_1000_leads: '1 000 Contacts / mois',
        pricing_feat_no_branding: 'Sans Identité Visuelle',
        pricing_feat_1_credit: '1 Crédit Design',
        pricing_feat_6_credits: '6 Crédits Design',
        pricing_feat_12_credits: '12 Crédits Design',
        pricing_feat_unlimited_campaigns: 'Campagnes Illimitées',
        pricing_feat_10k_leads: '10 000 Contacts / mois',
        pricing_feat_remove_branding: 'Marque Blanche (Sans logo TheWinSpot)',
        pricing_feat_priority_support: 'Support Prioritaire',
        pricing_feat_all_pro: 'Toutes les fonctionnalités Pro',
        pricing_feat_unlimited_leads: 'Contacts Illimités',
        pricing_feat_dedicated_manager: 'Account Manager Dédié',
        dashboard_stats_credits: 'Crédits Design',
        free_trial_title: 'Des questions ? Discutons-en.',
        free_trial_desc: 'Réservez une démo rapide de 15 min. On vous montre comment ça marche et on vous configure un compte d\'essai gratuit.',
        start_trial: 'Commencer mon Essai Gratuit',
        faq_title: 'Questions Fréquentes',
        faq_subtitle: 'Tout ce que vous devez savoir sur The Win Spot.',
        final_cta_title: 'Prêt à Booster Vos Ventes avec le Jeu ?',
        final_cta_subtitle: 'Rejoignez plus de 1 000 commerçants qui utilisent The Win Spot au quotidien.',
        faq_q_1: 'Comment êtes-vous sûrs que les numéros WhatsApp sont vrais ?',
        faq_a_1: 'Nous envoyons un code OTP (mot de passe unique) par WhatsApp au numéro saisi. Le client doit entrer ce code pour récupérer son cadeau. Résultat : une base de données 100% propre.',
        faq_q_2: 'Faut-il absolument scanner un QR code ?',
        faq_a_2: 'Pas du tout ! Le QR code est parfait en magasin, mais vous pouvez aussi partager un lien direct sur Instagram, par SMS, email, ou même intégrer le jeu sur votre site web.',
        faq_q_3: 'Comment empêcher la triche ou les joueurs compulsifs ?',
        faq_a_3: 'Notre système utilise le fingerprinting, le suivi IP et les cookies pour s\'assurer qu\'une personne ne joue qu\'une seule fois par campagne. C\'est 100% sécurisé.',
        faq_q_4: 'Le jeu peut-il être aux couleurs de ma marque ?',
        faq_a_4: 'Bien sûr ! Ajoutez votre logo, vos couleurs, personnalisez les textes des cadeaux et mettez vos propres images de fond. C\'est votre jeu, votre image.',
        faq_q_5: 'J\'ai plusieurs établissements, comment ça marche ?',
        faq_a_5: 'Aucun souci ! Créez une campagne par établissement ou une campagne globale. Vous pourrez suivre les performances de chaque boutique sur votre tableau de bord.',
        faq_q_6: 'Comment récupérer mes contacts ?',
        faq_a_6: 'Vous pouvez exporter votre liste en un clic au format CSV. Vous pouvez aussi relier l\'outil à votre CRM via notre API ou notre intégration Zapier.',
        faq_q_7: 'Quels sont les tarifs et y a-t-il un essai gratuit ?',
        faq_a_7: 'Nous proposons des forfaits Mensuels, 6 Mois et Annuels à partir de 29$/mois. Tout nouveau compte bénéficie de 7 jours d\'essai gratuit avec toutes les fonctionnalités Pro. Pas besoin de carte bancaire.',
        faq_q_8: 'Puis-je utiliser les Cartes à Gratter ?',
        faq_a_8: 'Oui ! Les Cartes à Gratter sont disponibles au même titre que la Roue de la Fortune. Elles sont 100% personnalisables et cartonnent auprès des clients.',
        faq_q_9: 'Êtes-vous en règle avec le RGPD ?',
        faq_a_9: 'Totalement. Nous respectons les normes RGPD et CCPA. Chaque joueur doit accepter vos conditions avant de jouer, et vous pouvez gérer les demandes de suppression de données facilement.',
        faq_q_10: 'Comment vous contacter en cas de problème ?',
        faq_a_10: 'Nous offrons un support par email réactif. Les abonnés 6 Mois et Annuels bénéficient d\'une priorité absolue et d\'un manager dédié.',
        // Section Labels
        section_label_process: 'En 3 Étapes Simples',
        section_label_use_cases: 'Cas Pratiques',
        section_label_testimonials: 'Avis Clients',
        section_label_pricing: 'Nos Offres',
        // Process
        process_subtitle: 'Du scan QR code au contact WhatsApp validé : moins de 30 secondes chrono.',
        process_step_1_mini_title: 'QR Code / Lien',
        process_step_1_mini_desc: 'En physique ou en ligne',
        process_step_2_mini_title: 'Tourner / Gratter',
        process_step_2_mini_desc: 'Expérience fun et ludique',
        process_step_3_mini_title: 'Contact Validé',
        process_step_3_mini_desc: 'Numéro WhatsApp vérifié',
        process_cta: 'Commencer à Récolter des Prospects',
        // Use Cases
        use_case_1_tag: 'Top pour le trafic de passage',
        use_case_2_tag: 'Top pour les repas sur place',
        use_case_3_tag: 'Top pour les événements',
        use_case_1_prize_1: 'Café Offert',
        use_case_1_prize_2: '-10% sur l\'addition',
        use_case_1_prize_3: '1 Acheté = 1 Offert',
        use_case_2_prize_1: 'Dessert Offert',
        use_case_2_prize_2: '-15% Prochaine Visite',
        use_case_2_prize_3: 'Menu VIP',
        use_case_3_prize_1: '-20% Immédiat',
        use_case_3_prize_2: 'Cadeau Surprise',
        use_case_3_prize_3: 'Bon d\'Achat',
        use_case_1_stat: 'Croissance x3,5',
        use_case_1_stat_desc: 'Base de données en 30 jours',
        use_case_2_stat: 'Taux de réclamation 87%',
        use_case_2_stat_desc: 'Avec des WhatsApp validés',
        use_case_3_stat: '+42% de fidélisation',
        use_case_3_stat_desc: 'Clients qui reviennent en boutique',
        use_cases_stat_1_value: '10+',
        use_cases_stat_1_label: 'Secteurs d\'activité',
        use_cases_stat_2_value: '30s',
        use_cases_stat_2_label: 'Temps de mise en place',
        use_cases_stat_3_value: '89%',
        use_cases_stat_3_label: 'Taux d\'engagement',
        // Testimonials
        testimonials_subtitle: 'De vrais résultats, obtenus par de vrais commerçants.',
        testimonial_1_text: 'On a lancé une roue de la fortune pour la semaine d\'ouverture de notre café. En seulement 5 jours, on a récupéré',
        testimonial_1_highlight: 'plus de 800 contacts',
        testimonial_1_suffix: ' et constaté une augmentation de 40% de la fréquentation. Les clients ont adoré le côté ludique — cela a rendu l\'expérience globale excitante et gratifiante.',
        testimonial_1_name: 'Sarah Lemoine',
        testimonial_1_role: 'Gérante de Café · Casablanca',
        testimonial_1_time: 'Il y a 2 semaines',
        testimonial_2_text: 'J\'étais sceptique au début. Mais l\'intégration du QR code a tout changé pour le resto. Les clients jouent directement à table, et on capte leurs infos en un éclair. Nos',
        testimonial_2_highlight: 'avis Google sont passés de 45 à 210+',
        testimonial_2_suffix: ' en deux mois. Le retour sur investissement parle de lui-même.',
        testimonial_2_name: 'Marc Dupont',
        testimonial_2_role: 'Restaurateur · Marrakech',
        testimonial_2_time: 'Il y a 1 mois',
        testimonial_3_text: 'Juste parfait pour nos pop-ups événementiels ! Ça se configure en 2 minutes et la roue à nos couleurs fait sensation. Résultat des courses :',
        testimonial_3_highlight: '1 200+ leads qualifiés',
        testimonial_3_suffix: ' sur trois week-ends d\'événements. Mon seul petit souhait serait d\'avoir encore plus de modèles de jeux !',
        testimonial_3_name: 'Amina El Fassi',
        testimonial_3_role: 'Responsable Marketing · Rabat',
        testimonial_3_time: 'Il y a 3 semaines',
        testimonials_aggregate: 'Basé sur plus de 50 avis certifiés',
        // Pricing
        pricing_trust_line: 'Sans frais cachés · Annulation libre · Paiement sécurisé',
        pricing_guarantee: 'Garantie satisfait ou remboursé de 30 jours',
        pricing_plan_starter: 'Starter',
        pricing_plan_professional: 'Pro',
        pricing_plan_business: 'Business',
        pricing_included: 'Ce qui est inclus :',
        pricing_everything_pro: 'Tout le plan Pro, plus :',
        pricing_save_detail_6m: '~416 MAD/mois — Vous économisez 15%',
        pricing_save_detail_annual: '~375 MAD/mois — Vous économisez 25%',
        pricing_feat_qr_gen: 'Génération de QR Code',
        pricing_feat_basic_analytics: 'Statistiques Basiques',
        pricing_feat_email_support: 'Support par Email',
        pricing_feat_custom_branding_2: 'Identité Visuelle Personnalisée',
        pricing_feat_priority_support_2: 'Support Prioritaire',
        pricing_feat_priority_email: 'Support Email Express',
        pricing_feat_advanced_analytics: 'Statistiques Avancées',
        pricing_feat_custom_qr: 'QR Codes Personnalisés',
        pricing_feat_ab_testing: 'A/B Testing de Campagnes',
        pricing_feat_phone_chat: 'Support Téléphone & Chat',
        pricing_feat_api_access: 'Accès API',
        pricing_feat_white_label: 'Option Marque Blanche',
        pricing_feat_multi_location: 'Gestion Multi-Boutiques',
        pricing_feat_custom_integrations: 'Intégrations Sur Mesure',
        pricing_new_badge: 'NOUVEAU',
        pricing_per_6months: '/6 mois',
        // Flyer Showcase
        showcase_label: 'Découvrez la Magie',
        showcase_title: 'Du Scan au Gain',
        showcase_subtitle: 'Découvrez comment vos clients interagissent avec nos flyers soigneusement conçus et nos expériences de jeu fluides.',
        showcase_1_badge: 'Parfums & Cosmétiques',
        showcase_1_title: 'Twin Fragrance',
        showcase_1_desc: 'Une roue de la fortune dorée et luxueuse qui s\'accorde parfaitement avec l\'image premium de la parfumerie. Les clients scannent le flyer et jouent instantanément pour gagner un cadeau spécial.',
        showcase_2_badge: 'Retail & Éducation',
        showcase_2_title: 'Library El Ihssane',
        showcase_2_desc: 'Une carte à gratter digitale captivante, idéale pour une campagne promotionnelle de rentrée scolaire. Il suffit de scanner l\'affiche interactive et de gratter pour découvrir le prix.',
        showcase_3_badge: 'Restaurants & Alimentation',
        showcase_3_title: 'Crusty Chicken',
        showcase_3_desc: 'Une roue de la fortune gourmande aux couleurs de la marque qui transforme les clients affamés en gagnants fidèles. Scannez le QR code sur la table pour gagner un accompagnement ou une boisson.',
        // Free Trial Form
        ft_title: 'Demandez votre essai gratuit',
        ft_subtitle: 'Remplissez ce formulaire et nous nous occupons de configurer votre première campagne.',
        ft_full_name: 'Nom & Prénom',
        ft_phone: 'Numéro de Téléphone / WhatsApp',
        ft_business_name: 'Nom de l\'établissement (Café / Resto / Magasin)',
        ft_city: 'Ville',
        ft_business_type: 'Secteur d\'activité',
        ft_type_cafe: 'Café',
        ft_type_restaurant: 'Restaurant',
        ft_type_store: 'Boutique',
        ft_type_beauty: 'Beauté / Salon',
        ft_type_gym: 'Salle de sport',
        ft_type_other: 'Autre',
        ft_type_other_placeholder: 'Précisez votre type d\'activité',
        ft_biggest_challenge: 'Votre plus grand défi en ce moment ?',
        ft_chal_retention: 'Fidéliser mes clients',
        ft_chal_google: 'Avoir plus d\'Avis Google',
        ft_chal_data: 'Collecter des contacts clients',
        ft_chal_followers: 'Booster mes réseaux sociaux',
        ft_chal_other: 'Autre',
        ft_chal_other_placeholder: 'Décrivez votre défi',
        ft_submit: 'Démarrer Mon Essai',
        ft_submitting: 'Envoi en cours...',
        ft_success: 'Super ! Nous vous contactons très vite.',
        ft_error: 'Oups, un problème est survenu. Veuillez réessayer.',
        // Advanced Analytics
        analytics_title: 'Analyses Avancées',
        analytics_subtitle: 'Des insights détaillés sur les performances de vos campagnes',
        analytics_unlock_title: 'Débloquer les Analyses Avancées',
        analytics_unlock_desc: 'Les analyses avancées sont disponibles dans les forfaits Growth et Business. Mettez à niveau pour accéder au suivi détaillé des parties, ratios victoires/défaites, distribution des gains, etc.',
        analytics_upgrade_btn: 'Mettre à niveau',
        analytics_back_btn: 'Retour au Tableau de Bord',
        analytics_feat_play: 'Suivi des Parties',
        analytics_feat_play_desc: 'Évolution des parties',
        analytics_feat_win: 'Ratios Victoire/Défaite',
        analytics_feat_win_desc: 'Détails par campagne',
        analytics_feat_prize: 'Analyse des Cadeaux',
        analytics_feat_prize_desc: 'Graphiques de distribution',
        analytics_total_plays: 'Total des Parties',
        analytics_total_plays_desc: 'Sessions de jeu jouées',
        analytics_win_rate: 'Taux de Victoire',
        analytics_win_rate_desc: 'Parties gagnantes',
        analytics_redemption_rate: 'Taux de Réclamation',
        analytics_redemption_rate_desc: 'Cadeaux réellement récupérés',
        analytics_email_capture: 'Collecte d\'Emails',
        analytics_email_capture_desc: 'Prospects avec adresse email',
        analytics_chart_plays: 'Parties dans le Temps',
        analytics_chart_plays_desc: 'Volume de jeu quotidien pour la période',
        analytics_chart_winloss: 'Répartition Victoires vs Défaites',
        analytics_no_data: 'Aucune donnée pour le moment',
        analytics_top_campaigns: 'Top Campagnes',
        analytics_top_campaigns_desc: 'Les 10 meilleures campagnes par nombre de prospects',
        analytics_no_campaigns: 'Aucune donnée de campagne pour cette période',
        analytics_table_campaign: 'Campagne',
        analytics_table_views: 'Vues',
        analytics_table_plays: 'Parties',
        analytics_table_leads: 'Prospects',
        analytics_table_conversion: 'Conversion',
        analytics_table_winrate: 'Taux de Victoire',
        analytics_chart_prize: 'Distribution des Cadeaux',
        analytics_chart_prize_desc: 'Top 6 des cadeaux remportés',
        analytics_game_type: 'Comparaison des Jeux',
        analytics_game_type_desc: 'Prospects par type de jeu',
        analytics_spin_to_win: 'Roue de la Fortune',
        analytics_scratch_and_win: 'Cartes à Gratter',
        analytics_loading_chart: 'Chargement du graphique...',
        analytics_range_7d: 'Les 7 derniers jours',
        analytics_range_30d: 'Les 30 derniers jours',
        analytics_range_90d: 'Les 90 derniers jours',
        analytics_range_all: 'Depuis le début',
        analytics_wins: 'victoires',
        analytics_losses: 'défaites',
        // Per-campaign Analytics
        campaign_analytics_back: 'Retour aux Campagnes',
        campaign_analytics_views: 'Vues',
        campaign_analytics_plays: 'Parties',
        campaign_analytics_leads: 'Prospects',
        campaign_analytics_win_rate: 'Taux de Victoire',
        campaign_analytics_redemption: 'Réclamation',
        campaign_analytics_chart_leads: 'Évolution des Prospects',
        campaign_analytics_chart_leads_desc: 'Les 30 derniers jours',
        campaign_analytics_funnel: 'Entonnoir de Conversion',
        campaign_analytics_funnel_desc: 'Des vues aux réclamations',
        campaign_analytics_prize_dist: 'Distribution des Cadeaux',
        campaign_analytics_prize_dist_desc: 'Top cadeaux remportés',
        campaign_analytics_recent_leads: 'Prospects Récents',
        campaign_analytics_recent_leads_desc: 'Les {recentLeads.length} derniers prospects sur {totalLeads}',
        campaign_analytics_no_leads: 'Aucun prospect capturé pour cette campagne',
        campaign_analytics_recent_last: 'Derniers ',
        campaign_analytics_recent_of: ' sur ',
        campaign_analytics_recent_total: ' prospects au total',
        campaign_analytics_table_phone: 'Téléphone',
        campaign_analytics_table_prize: 'Cadeau Remporté',
        campaign_analytics_table_result: 'Résultat',
        campaign_analytics_table_redeemed: 'Réclamé',
        campaign_analytics_table_date: 'Date',
        campaign_analytics_badge_won: 'Gagné',
        campaign_analytics_badge_lost: 'Perdu',
        campaign_analytics_badge_yes: 'Oui',
        campaign_analytics_badge_no: 'Non',
        // Onboarding Modal
        ob_step1_title: 'Bienvenue sur The Win Spot',
        ob_step1_text: "Vous êtes à quelques minutes de transformer chaque client en prospect. Configurons votre compte.",
        ob_step1_btn: 'C\'est parti',
        ob_step2_title: 'À Votre Image',
        ob_step2_text: 'Ajoutez votre logo et vos couleurs. Vos campagnes doivent refléter votre marque, pas la nôtre.',
        ob_next: 'Suivant',
        ob_step3_title: 'En Ligne en Quelques Minutes',
        ob_step3_text: "Choisissez une roue ou une carte à gratter, définissez vos cadeaux et partagez votre QR code. C'est tout.",
        ob_step4_title: "Vous Êtes Prêt !",
        ob_step4_text: 'Partagez votre QR code partout : imprimez-le, publiez-le, envoyez-le. Chaque scan est un prospect potentiel.',
        ob_start_winning: 'Commencer à Gagner',
        ob_skip: 'Passer',
        ob_saving: 'Enregistrement...',
        // Pricing
        pricing_downgrade_title: 'Confirmer le changement',
        pricing_downgrade_desc_part1: 'Êtes-vous sûr de vouloir passer au forfait ',
        pricing_downgrade_desc_part2: "? Vous perdrez l'accès aux fonctionnalités premium à la fin de votre période en cours.",
        pricing_downgrade_cancel: 'Annuler',
        pricing_downgrade_confirm: 'Confirmer le changement',
        pricing_save_17: 'Économisez 17%',
        pricing_current_plan: 'Forfait Actuel',
        pricing_upgrade: 'Passer au forfait ',
        pricing_downgrade: 'Passer au forfait ',
        pricing_choose_growth: 'Choisir Growth',
        pricing_get_plan: 'Obtenir ',
        pricing_includes: 'Inclus',
        pricing_everything_growth: 'Tout le forfait Growth, plus',
        pricing_soon: 'Bientôt',
        // Choose Plan
        choose_plan_title: 'Une dernière étape avant le lancement',
        choose_plan_subtitle: 'Choisissez un forfait payant ou demandez un essai gratuit de 7 jours. Annulable à tout moment.',
        choose_plan_free_badge: 'Gratuit',
        choose_plan_free_title: 'Essai Gratuit de 7 Jours',
        choose_plan_free_desc: 'Testez la plateforme, aucune carte requise',
        choose_plan_free_duration: '/ 7 jours',
        choose_plan_requesting: 'Demande en cours...',
        choose_plan_request_btn: 'Demander mon essai gratuit',
        choose_plan_includes: 'Inclus',
        choose_plan_feat_1: '1 campagne active',
        choose_plan_feat_2: 'Génération de QR codes',
        choose_plan_feat_3: 'Analyses basiques',
        choose_plan_feat_4: 'Barrière sociale',
        choose_plan_feat_5: 'Identité visuelle',
        choose_plan_feat_6: 'Crédits de design (flyers)',
        choose_plan_footer: 'Tous les prix sont en MAD. Annulable à tout moment. Sans frais cachés.',
        // Campaign Edit / Create
        scratch_card_locked: 'Disponible avec les forfaits Growth et Business',
        // Design Request Tooltip
        design_req_tooltip_loading: 'Chargement...',
        design_req_tooltip_credits: 'Demander un Design (Reste {credits} crédit(s))',
        design_req_tooltip_unlimited: 'Demander un Design (Crédits illimités)',
        design_req_tooltip_empty: 'Aucun crédit restant',
        // Plans & Features
        plan_starter: 'Starter',
        plan_growth: 'Growth',
        plan_business: 'Business',
        plan_starter_desc: 'Idéal pour tester',
        plan_growth_desc: 'Idéal pour accélérer',
        plan_business_desc: 'Idéal pour les pros',
        plan_feat_active_5: '5 campagnes actives',
        plan_feat_active_20: '20 campagnes actives',
        plan_feat_active_unlimited: 'Campagnes illimitées',
        plan_feat_qr: 'Création de QR codes',
        plan_feat_analytics_basic: 'Statistiques basiques',
        plan_feat_analytics_adv: 'Statistiques avancées',
        plan_feat_analytics_camp: 'Statistiques par campagne',
        plan_feat_social_gate: 'Action sociale (IG/Google/TikTok)',
        plan_feat_branding: 'Identité visuelle',
        plan_feat_white_label: 'Marque blanche',
        plan_feat_success_mgr: 'Account Manager dédié',
        plan_feat_support_wa: 'Support Téléphone & WhatsApp',
        plan_feat_remove_brand: 'Suppression du logo The Win Spot',
        plan_feat_credits_1: '1 crédit flyer / an',
        plan_feat_credits_4: '4 crédits flyer / an',
        plan_feat_credits_10: '10 crédits flyer / an',
        plan_badge_popular: 'Le Plus Populaire',
        pricing_monthly: 'Mensuel',
        pricing_yearly: 'Annuel',
        pricing_billed_as: 'Facturé ',
        pricing_per_year: ' MAD/an',
        pricing_toast_success: 'Forfait mis à jour !',
        pricing_toast_error: 'Erreur lors de la mise à jour',
        pricing_everything_starter: 'Tout le forfait Starter, plus',
        pricing_per_month: '/mois',
        settings_placeholder_email: "vous@exemple.com",
        settings_placeholder_phone: "Numéro de téléphone",
        settings_placeholder_company: "Nom de votre entreprise",
        requests_dialog_yes_cancel: "Oui, annuler la demande",
        requests_dialog_keep: "Non, conserver la demande",
        requests_dialog_refund_note: "Votre crédit de design sera immédiatement remboursé sur votre compte.",
        requests_dialog_desc: "Cela annulera votre demande de design de flyer professionnel. Vous ne pouvez pas annuler cette action.",
        requests_dialog_title: "Êtes-vous absolument sûr ?",
        requests_file_unavailable: "Fichier indisponible",
        requests_action_download: "Télécharger le PDF",
        requests_action_cancel: "Annuler la demande",
        requests_table_final_design: "Design final",
        requests_table_submitted: "Soumis",
        requests_table_status: "Statut",
        requests_table_domain: "Secteur d'activité",
        requests_table_campaign: "Campagne",
        requests_view_campaigns_btn: "Voir les campagnes",
        requests_empty_desc: "Besoin d'un superbe design de flyer professionnel pour vos campagnes ? Demandez-en un en utilisant vos crédits de design dans l'onglet Campagnes.",
        requests_empty_title: "Aucune demande de design pour le moment",
        requests_subtitle: "Gérez vos demandes de design de flyer professionnel et téléchargez les PDF terminés.",
        requests_title: "Demandes de design",
        requests_toast_cancel_failed: "Échec de l'annulation de la demande : ",
        requests_toast_cancelled: "Demande annulée avec succès !",
        requests_status_unknown: "Inconnu",
        requests_status_cancelled: "Annulé",
        requests_status_rejected: "Rejeté",
        requests_status_completed: "Terminé",
        requests_status_working: "En cours",
        requests_status_pending: "En attente",
        requests_toast_load_failed: "Échec du chargement des demandes de design.",
        branding_delete_warning_desc: "La suppression détachera ce préréglage des campagnes ci-dessus. Elles conserveront leurs données de marque actuelles.",
        branding_delete_warning: "⚠️ Ce préréglage est utilisé dans {count} campagne{plural} :",
        branding_color_accent_title: "Accent",
        branding_color_secondary_title: "Secondaire",
        branding_color_primary_title: "Primaire",
        branding_color_suffix: "couleur",
        branding_colors_suffix: "couleurs",
        branding_checking_usage: "Vérification de l'utilisation...",
        branding_delete_detach: "Supprimer et détacher",
        bg_preset_target: "Style cible",
        bg_preset_restaurant: "Gastronomie",
        bg_preset_play_2: "Ludique 2",
        bg_preset_play_1: "Ludique 1",
        bg_preset_pizza: "Pizzeria",
        bg_preset_gym_4: "Salle de sport 4",
        bg_preset_gym_3: "Salle de sport 3",
        bg_preset_gym_2: "Salle de sport 2",
        bg_preset_gym_1: "Salle de sport 1",
        bg_preset_coffee_2: "Cafétéria 2",
        bg_preset_coffee_1: "Cafétéria 1",
        bg_preset_cakes: "Gâteaux sucrés",
        bg_preset_burger: "Fast-food burger",
        bg_preset_barber_3: "Salon de coiffure 3",
        bg_preset_barber_2: "Salon de coiffure 2",
        bg_preset_barber_1: "Salon de coiffure 1",
        category_other: "Autre",
        category_play: "Ludique",
        category_gym: "Salle de sport",
        category_coffee: "Café",
        category_barber: "Coiffeur",
        category_food: "Nourriture",
        create_preview_using_logo_desc: "Ce logo sera utilisé pour votre design.",
        create_preview_using_logo: "Utilisation du logo de la campagne",
        create_preview_scratch: "GRATTER",
        create_preview_win: "Gagné !",
        create_preview_live: "Aperçu en direct",
        create_social_lock: "Mettre à niveau pour supprimer",
        create_social_tiktok: "Nécessite TikTok",
        create_social_google: "Nécessite Google",
        create_social_instagram: "Nécessite Instagram",
        create_bg_limits: "PNG, JPG (5 Mo)",
        create_bg_preview: "Aperçu de l'arrière-plan",
        create_bg_none: "Aucun",
        create_bg_category: "Choisir une catégorie",
        create_bg_upload: "Télécharger personnalisé",
        create_bg_library: "Bibliothèque",
        create_custom_optional: "Optionnel",
        create_custom_accent: "Couleur d'accentuation",
        create_custom_secondary: "Couleur secondaire",
        create_custom_primary: "Couleur primaire",
        create_custom_logo_limits: "PNG, JPG jusqu'à 2 Mo",
        create_custom_logo_upload: "Téléchargez votre logo",
        create_custom_logo: "Logo",
        create_preset_choose: "Choisir un préréglage",
        create_preset_empty_desc: "Créez-en un d'abord sur la page Branding, ou utilisez un Branding personnalisé.",
        create_preset_empty_title: "Aucun préréglage de marque trouvé.",
        create_growth_business_only_toast: "La carte à gratter est disponible sur les forfaits Growth & Business.",
        create_growth_business_only: "Disponible sur les forfaits Growth & Business",
        create_toast_create_failed: "Erreur lors de la création de la campagne : ",
        create_toast_launched: "Campagne lancée !",
        create_toast_prizes_min: "Veuillez ajouter au moins 2 prix",
        create_toast_enter_name: "Veuillez entrer un nom de campagne",
        create_toast_bg_upload_failed: "Échec du téléchargement de l'arrière-plan : ",
        create_toast_bg_invalid: "Veuillez télécharger un fichier image valide",
        create_toast_bg_limit: "L'image d'arrière-plan doit être inférieure à 5 Mo",
        create_toast_try_again_buffer: "Veuillez ajouter une option tampon \\\"Réessayer\\\"",
        create_toast_prize_percentage: "Tous les prix doivent avoir un pourcentage valide (0-100)",
        create_toast_prize_name: "Tous les prix doivent avoir un nom",
        create_toast_upload_failed: "Échec du téléchargement du logo : ",
        create_toast_size_limit: "La taille du fichier doit être inférieure à 2 Mo",
        campaigns_form_no_credits: "Aucun crédit restant.",
        campaigns_form_submit: "Soumettre la demande (1 crédit)",
        campaigns_form_notes_placeholder: "Toutes demandes spéciales, couleurs, textes à inclure...",
        campaigns_form_notes: "Notes supplémentaires (facultatif)",
        campaigns_form_domain_specify: "Précisez votre type d'entreprise...",
        campaigns_form_domain_placeholder: "Sélectionnez votre type d'entreprise",
        campaigns_form_domain: "Secteur d'activité *",
        campaigns_form_logo_limits: "PNG, JPG ou SVG. Max 5 Mo.",
        campaigns_form_diff_logo: "Utiliser un autre logo",
        campaigns_form_using_logo_desc: "Ce logo sera utilisé pour votre design.",
        campaigns_form_using_logo: "Utilisation du logo de la campagne",
        campaigns_form_logo: "Logo",
        campaigns_form_title: "Demander un design professionnel",
        campaigns_assets_flyer_no_credits: "Plus de crédits. Contactez l'administrateur pour en obtenir plus.",
        campaigns_assets_flyer_req_btn: "Demander un design (1 crédit)",
        campaigns_assets_flyer_submitting: "Soumission...",
        campaigns_assets_flyer_success_desc: "Nous vous enverrons le PDF par e-mail sous 24 à 48 heures.",
        campaigns_assets_flyer_success: "Demande envoyée !",
        campaigns_assets_flyer_desc: "Besoin d'un flyer professionnel pour votre campagne ? Nous allons concevoir un magnifique PDF pour vous.",
        campaigns_assets_flyer_unlimited: "Crédits illimités",
        campaigns_assets_flyer_title: "Design de flyer professionnel",
        campaigns_assets_link_title: "Lien direct",
        campaigns_assets_qr_download: "Télécharger le QR code",
        campaigns_assets_qr_title: "QR Code",
        campaigns_assets_title: "Ressources de la campagne",
        campaigns_toast_autopause_failed: "Échec de la mise en pause automatique de la campagne pour modification",
        campaigns_pause_dialog_btn: "Pause & Continuer",
        campaigns_pause_dialog_cancel: "Annuler",
        campaigns_pause_dialog_desc: "Vous ne pouvez pas modifier une campagne active. Souhaitez-vous la mettre en pause maintenant pour effectuer des modifications ? Vous pourrez la reprendre une fois terminé.",
        campaigns_pause_dialog_title: "Suspendre la campagne pour modifier",
        campaigns_delete_dialog_btn: "Supprimer la campagne",
        campaigns_delete_dialog_cancel: "Annuler",
        campaigns_delete_dialog_desc: "Cela supprimera le jeu et tous les prospects associés. Cette action est irréversible.",
        campaigns_delete_dialog_title: "Êtes-vous sûr ?",
        campaigns_edit_dialog_save: "Enregistrer les modifications",
        campaigns_edit_dialog_cancel: "Annuler",
        campaigns_edit_dialog_label: "Nom de la campagne",
        campaigns_edit_dialog_desc: "Entrez un nouveau nom pour votre campagne.",
        campaigns_edit_dialog_title: "Modifier le nom de la campagne",
        campaigns_dropdown_delete: "Supprimer",
        campaigns_dropdown_resume: "Reprendre la campagne",
        campaigns_dropdown_pause: "Suspendre la campagne",
        campaigns_dropdown_edit: "Modifier la campagne",
        campaigns_dropdown_no_credits: "Aucun crédit",
        campaigns_dropdown_req_design: "Demander un design",
        campaigns_dropdown_view_assets: "Voir les ressources",
        campaigns_credits_none: "Aucun crédit restant",
        campaigns_credits_remaining: "Demander un design ({credits} crédits restants)",
        campaigns_credit_remaining: "Demander un design ({credits} crédit restant)",
        campaigns_credits_loading: "Chargement...",
        campaigns_toast_req_failed: "Échec de la soumission de la demande de design : ",
        campaigns_toast_req_submitted: "Demande de design soumise !",
        campaigns_toast_specify_domain: "Veuillez préciser votre secteur d'activité.",
        campaigns_toast_select_domain: "Veuillez sélectionner un secteur d'activité.",
        campaigns_toast_qr_downloaded: "Code QR téléchargé !",
        campaigns_toast_copied: "Lien copié dans le presse-papiers !",
        campaigns_toast_delete_failed: "Échec de la suppression de la campagne",
        campaigns_toast_deleted: "Campagne supprimée",
        campaigns_toast_rename_failed: "Échec du changement de nom de la campagne",
        campaigns_toast_renamed: "Campagne renommée",
        campaigns_toast_status_failed: "Échec de la mise à jour du statut",
        campaigns_paused_word: "suspendue",
        campaigns_resumed: "reprise",
        campaigns_toast_status_updated: "Campagne {status}",
        campaigns_status_badge_draft: "Brouillon",
        campaigns_status_paused: "Suspendue",
        campaigns_status_active: "Active",
        domain_other: "Autre",
        domain_real_estate: "Immobilier",
        domain_fitness: "Fitness / Sport",
        domain_beauty: "Beauté / Spa",
        domain_retail: "Commerce de détail",
        domain_cafe: "Café",
        domain_restaurant: "Restaurant",
        something_went_wrong: "Une erreur est survenue. Veuillez réessayer.",
        choose_plan_failed_request_trial: "Échec de la demande d'essai",
        choose_plan_trial_activated: "Essai activé !",
        choose_plan_request_received: "Demande reçue",
        campaigns_status_draft: "Brouillon",
        campaign_analytics_edit: "Modifier la campagne",
        dashboard_loading_chart: "Chargement du graphique...",
        dashboard_leads_views_ratio: "Prospects / Vues",
        dashboard_lead_captured: "Prospect capturé",
        leads_of: "sur",
        leads_loading: "Chargement",
        leads_load_more: "Charger plus",
        settings_cancel: "Annuler",
        settings_edit: "Modifier",
        settings_email_reverify: "Le changement d'e-mail nécessite une nouvelle vérification.",
        settings_current_plan: "Abonnement actuel",
        settings_inactive: "Inactif",
        settings_expires: "Expire le",
        settings_renews: "Se renouvelle le",
        settings_in_days: "dans {days} jours",
        settings_expired: "Expiré",
        settings_upgrade_plan: "Mettre à niveau l'abonnement",
        settings_manage_sub: "Gérer l'abonnement",
        settings_need_higher_limits: "Besoin de limites plus élevées ? Contactez le support pour mettre à niveau votre forfait.",
        settings_delete_desc: "Supprimez définitivement votre compte et toutes les données associées. Cette action est irréversible.",
        settings_delete_dialog_title: "Supprimer le compte",
        settings_delete_dialog_desc: "Cette action est irréversible. Cela supprimera définitivement votre compte et effacera vos données de nos serveurs.",
        settings_delete_type_confirm: "Veuillez saisir {deleteText} pour confirmer.",
        settings_delete_placeholder: "Saisir SUPPRIMER",
        settings_delete_btn_confirm: "Supprimer définitivement",
        settings_toast_invalid_email: "Veuillez entrer une adresse e-mail valide",
        settings_toast_verification_sent: "Lien de vérification envoyé sur votre nouvel e-mail.",
        settings_toast_save_failed: "Échec de l'enregistrement du profil",
        settings_toast_save_success: "Profil enregistré avec succès",
        settings_toast_fill_passwords: "Veuillez remplir tous les champs de mot de passe.",
        settings_toast_pass_short: "Le nouveau mot de passe doit comporter au moins 6 caractères.",
        settings_toast_pass_mismatch: "Les nouveaux mots de passe ne correspondent pas.",
        settings_toast_pass_success: "Mot de passe mis à jour avec succès",
        settings_toast_pass_failed: "Échec de la modification du mot de passe",
        settings_toast_delete_success: "Compte supprimé avec succès.",
        settings_toast_delete_failed: "Échec de la suppression du compte",
        branding_click_upload: "Cliquez pour télécharger le logo",
        branding_upload_limits: "PNG, JPG jusqu'à 2 Mo",
        branding_optional: "Optionnel",
        branding_toast_load_failed: "Échec du chargement des préréglages de marque",
        branding_toast_size_limit: "La taille du fichier doit être inférieure à 2 Mo",
        branding_toast_upload_failed: "Échec du téléchargement du logo :",
        branding_toast_enter_name: "Veuillez entrer un nom de préréglage",
        branding_toast_primary_required: "La couleur primaire est requise",
        branding_toast_create_failed: "Échec de la création du préréglage :",
        branding_toast_delete_failed: "Échec de la suppression du préréglage",
        branding_saving: "Enregistrement...",
        branding_uploading: "Téléchargement...",
        branding_cancel: "Annuler",
        auth_back_to_home: "Retour à l'accueil",
        auth_welcome_back: "Bon retour",
        auth_sign_in_desc: "Connectez-vous pour accéder à votre tableau de bord",
        auth_email: "Adresse e-mail",
        auth_password: "Mot de passe",
        auth_password_placeholder: "Entrez votre mot de passe",
        auth_remember_me: "Se souvenir de moi",
        auth_signing_in: "Connexion en cours...",
        auth_sign_in: "Se connecter",
        auth_or: "ou",
        auth_dont_have_account: "Vous n'avez pas de compte ? S'inscrire",
        auth_all_rights_reserved: "Tous droits réservés.",
        auth_create_account_title: "Créer votre compte",
        auth_get_started: "Commencez avec The Win Spot",
        auth_business_name: "Nom de l'entreprise",
        auth_business_placeholder: "Nom de votre entreprise",
        auth_confirm_password: "Confirmer le mot de passe",
        auth_confirm_placeholder: "Répétez votre mot de passe",
        auth_creating_account: "Création du compte...",
        auth_create_account: "Créer un compte",
        auth_already_have_account: "Vous avez déjà un compte ? Se connecter",
        auth_validation_mismatch: "Les mots de passe ne correspondent pas.",
        auth_validation_short: "Le mot de passe doit comporter au moins 6 caractères.",
        auth_placeholder_email: "vous@exemple.com",
        auth_placeholder_min_chars: "Min 6 caractères",
        ft_back: "Retour",
        ft_return_home: "Retour à l'accueil",
        prize_mgr_desc: "Définissez la chance pour chaque prix. Réessayer remplit le reste automatiquement.",
        prize_mgr_game_config: "Configuration du jeu",
        prize_mgr_wheel_slices: "Tranches de la roue",
        prize_mgr_slices: "Tranches",
        prize_mgr_prizes_label: "Prix",
        prize_mgr_prizes_count: "prix",
        prize_mgr_prize_number: "Prix",
        prize_mgr_total_warning: "doit être inférieur à 100 % pour que Réessayer ait au moins 1 %.",
        checkout_btn_loading: "Chargement...",
        checkout_btn_config_error: "Erreur de configuration du paiement. Veuillez contacter le support.",
        checkout_btn_error: "Erreur de paiement :",
        play_campaign_paused: "Campagne suspendue",
        play_campaign_paused_desc: "Cette campagne est actuellement suspendue. Veuillez revenir plus tard.",
        play_campaign_inactive: "Campagne inactive",
        play_campaign_inactive_desc: "Cette campagne est temporairement inactive car l'abonnement a expiré ou est suspendu.",
        play_game_not_found: "Jeu non trouvé",
        play_game_not_found_desc: "La campagne que vous recherchez n'existe pas ou s'est terminée.",
        play_error_title: "Oups ! Une erreur est survenue",
        play_error_desc: "Erreur de la page de jeu :",
        play_error_retry: "Réessayer",
        play_spin_to_win: "Faites tourner la roue pour gagner des prix incroyables !",
        play_scratch_to_win: "Grattez la carte pour révéler votre prix !",
        play_spin_now: "TOURNER MAINTENANT",
        play_scratch_me: "GRATTE-MOI",
        play_coming_soon: "Fonctionnalité carte à gratter bientôt disponible",
        play_loading: "Chargement du jeu...",
        play_win_code_ready: "Votre code gagnant est prêt :",
        play_prev_code: "Votre code précédemment réclamé :",
        play_already_won: "Déjà gagné",
        play_already_played: "Déjà joué",
        play_better_luck: "Meilleure chance la prochaine fois !",
        play_used_daily: "Vous avez utilisé votre lancer quotidien. Meilleure chance la prochaine fois !",
        play_didnt_win: "Malheureusement, vous n'avez pas gagné cette fois. Merci d'avoir joué !",
        play_mabrouk: "Mabrouk !",
        play_scratch_fail_cover: "Échec du chargement de la couverture à gratter.",
        play_scratch_shimmer: "Chargement...",
        play_scratch_silver_foil: "Grattez la pellicule d'argent pour révéler votre prix !",
        play_scratch_won_desc: "Vous avez gagné ! Réclamez votre prix ci-dessous.",
        play_scratch_lose_desc: "Meilleure chance la prochaine fois !",
        play_sg_unlocked: "Déverrouillé ! 🎉",
        play_sg_title: "Déverrouillez votre chance de gagner !",
        play_sg_ready: "Préparez-vous à jouer...",
        play_sg_action_prefix: "Effectuez les actions ci-dessous pour jouer",
        play_sg_unlock_btn: "Compléter les actions pour déverrouiller",
        play_st_unlocked: "Récompense déverrouillée ! 🎉",
        play_st_title: "Déverrouillez votre récompense",
        play_st_desc: "Effectuez les tâches ci-dessous pour réclamer votre prix.",
        play_st_ready: "Préparez-vous à réclamer votre prix !",
        play_st_unlock_btn: "Compléter les actions pour déverrouiller la récompense",
        play_sv_verifying: "Vérification...",
        play_sv_opening: "Ouverture de {platformName}...",
        play_sv_waiting: "En attente de votre {actionVerb}...",
        play_sv_verifying_platform: "Vérification auprès de {platformName}...",
        play_sv_confirmed_google: "Visite sur Google Maps confirmée !",
        play_sv_confirmed_follow: "Abonnement {platformName} confirmé !",
        play_sv_action_instagram: "Suivez-nous sur Instagram",
        play_sv_action_tiktok: "Suivez-nous sur TikTok",
        play_sv_action_google: "Notez-nous 5 étoiles",
        play_sv_instagram: "Instagram",
        play_sv_tiktok: "TikTok",
        play_sv_google: "Google Maps",
        play_req_whatsapp: "Numéro WhatsApp pour réclamer",
        play_req_consent: "J'accepte de recevoir des mises à jour",
        play_req_phone_placeholder: "06xxxxxxxx ou +212xxxxxxxx",
        play_req_title: "Entrez vos coordonnées pour jouer",
        play_req_desc: "Nous avons besoin de votre numéro WhatsApp pour vous envoyer votre prix si vous gagnez !",
        play_req_invalid_phone: "Entrez un numéro marocain valide (06/07/05)",
        play_req_submit_btn: "Commencer à jouer",
        play_win_claim_btn: "Réclamer mon prix",
        play_win_toast_already_claimed: "Vous avez déjà réclamé un prix pour cette campagne.",
        play_win_toast_failed: "Échec de la réclamation du prix. Veuillez réessayer.",
        play_win_enter_phone: "Entrez votre numéro de téléphone pour révéler votre code de prix !",
        play_btn_close: "Fermer",
        play_btn_continue: "Continuer",
        play_so_close: "Proche du but !",
        play_btn_spin_again: "Rejouer",
        play_scratch_tap_reveal: "Vous ne pouvez pas gratter ? Appuyez pour révéler instantanément",
        play_scratch_revealed: "révélé",
        play_congrats: "🎊 Félicitations ! 🎊",
        play_verified: "Vérifié !",
        play_unlocking: "Déverrouillage...",
        play_success: "Succès !",
        play_sv_action_google_maps: "Visitez-nous sur Google Maps",
        play_sv_action_review: "laisser un avis",
        play_sv_action_follow: "suivre",
        play_win_try_again_desc: "N'abandonnez pas – réessayez pour avoir une chance de gagner !",
        play_win_you_won: "Vous avez gagné {prizeName}",
        play_win_screenshot_warning: "📣 Important : Prenez une capture d'écran ou copiez ce code avant de fermer ! Présentez-le au personnel pour réclamer votre prix.",
        play_win_saved_code_btn: "J'ai enregistré mon code",
        play_win_phone_placeholder: "612 34 56 78",
        play_win_invalid_phone: "Entrez un numéro de téléphone valide",
        play_win_consent_label: "J'accepte les conditions générales et les messages promotionnels. Je peux me désabonner à tout moment.",
        play_win_claiming: "Réclamation...",
        play_spin_center: "TOURNER",
        play_you_won_lbl: "Vous avez gagné :",
        play_back_to_home_btn: "Retour à l'accueil",
        play_welcome_back_title: "Bon retour !",
        play_show_to_staff: "Présentez ce code au personnel pour réclamer votre prix.",
        checkout_choose_plan: "Choisissez votre forfait",
        checkout_plan_starter: "Forfait Starter",
        checkout_plan_standard: "Forfait Standard",
        checkout_plan_premium: "Forfait Premium",
        checkout_monthly: "Mensuel",
        checkout_yearly: "Annuel",
        checkout_save_17: "Économisez 17%",
        checkout_select_payment: "Sélectionnez le mode de paiement",
        checkout_secured_info: "Toutes vos informations seront sécurisées et protégées",
        checkout_method_card: "Carte de crédit / débit",
        checkout_method_cih: "CIH Bank (Virement)",
        checkout_method_attijari: "Attijari Bank (Virement)",
        checkout_method_agent: "Contacter un conseiller (WhatsApp)",
        checkout_btn_confirm: "Confirmer et continuer",
        checkout_btn_back_methods: "Retour aux modes de paiement",
        checkout_steps_title: "Voici les étapes à suivre :",
        checkout_step_open_app: "1- Ouvrez l'application mobile {bankName} sur votre appareil",
        checkout_step_add_beneficiary: "2- Ajoutez ce bénéficiaire :",
        checkout_acc_number: "Numéro de compte (Même banque)",
        checkout_copy: "Copier",
        checkout_full_rib: "RIB complet (Autres banques)",
        checkout_beneficiary_name: "3- Nom du bénéficiaire :",
        checkout_deposit_amount: "4- Saisissez le montant à déposer :",
        checkout_motif_title: "5- Dans le motif du virement, écrivez ceci :",
        checkout_motif_warning: "Incluez ce code exact afin que nous puissions valider votre virement rapidement.",
        checkout_btn_done: "Terminé",
        checkout_btn_back_instructions: "Retour aux instructions",
        checkout_thank_you: "Merci pour votre paiement",
        checkout_upload_receipt_desc: "Votre paiement a été effectué, veuillez télécharger votre reçu pour démarrer le service.",
        checkout_upload_receipt_title: "Téléchargez votre reçu",
        checkout_upload_limits: "Formats acceptés : JPG, PNG, GIF, PDF (max 5 Mo)",
        checkout_uploading: "Téléchargement...",
        checkout_btn_submit_receipt: "Envoyer le reçu",
        checkout_success_title: "Reçu envoyé !",
        checkout_success_desc: "Merci ! Nous avons reçu votre reçu et notre équipe validera votre virement sous peu. Les limites de votre compte seront activées instantanément dès approbation.",
        checkout_order_ref: "Référence de commande :",
        checkout_payment_method: "Mode de paiement :",
        checkout_amount: "Montant :",
        checkout_btn_dashboard: "Aller au tableau de bord",
        checkout_toast_billing_err: "Erreur de configuration de facturation.",
        checkout_toast_link_failed: "Échec de génération du lien de paiement.",
        checkout_toast_size_limit: "La taille du fichier dépasse la limite de 5 Mo.",
        checkout_toast_select_receipt: "Veuillez sélectionner un fichier de reçu à télécharger.",
        checkout_toast_upload_success: "Reçu téléchargé avec succès !",
        checkout_toast_copied_acc: "Numéro de compte copié !",
        checkout_toast_copied_rib: "RIB complet copié !",
        checkout_toast_copied_ref: "Code de référence copié !",
        settings_scheduled_change: "Changement de forfait planifié",
        settings_scheduled_change_desc: "Votre forfait passera à {planName} à la fin de votre période en cours. Si vous en avez besoin immédiatement (ASAP), contactez-nous via WhatsApp pour l'activer sur-le-champ.",
        settings_btn_activate_wa: "Activer immédiatement via WhatsApp",
        settings_manage_sub_desc: "Comme vous avez payé par virement bancaire, la gestion et l'annulation de votre abonnement se font manuellement. Contactez-nous sur WhatsApp pour toute modification.",
        settings_btn_contact_wa: "Contacter sur WhatsApp",
        pricing_toast_bank_transfer_switch: "Votre forfait a été mis à jour. Comme vous avez payé par virement bancaire, veuillez contacter le support si vous avez besoin d'un remboursement ou d'un calcul au prorata.",
        pricing_toast_scheduled_switch: "Votre changement de forfait est planifié pour votre prochain renouvellement. Si vous en avez besoin immédiatement, contactez le support pour l'activer sur-le-champ !",
        settings_wa_change_msg: "Bonjour, je souhaite activer immédiatement mon changement de forfait vers {planName}. Pouvez-vous m'aider ?",
        settings_wa_manage_msg: "Bonjour, je souhaite gérer mon abonnement (payé par virement bancaire). Pouvez-vous m'aider ?",
        checkout_wa_message: "Bonjour, je suis intéressé(e) par le forfait {planName} ({cycle}) à {price} MAD. Je souhaite payer via agent. Pouvez-vous m'aider ?",

    },
    ar: {
        "choosePlan.paused.subtitle": "انتهى اشتراكك. اختر خطة أدناه لإعادة تفعيل حسابك.",
        "choosePlan.paused.title": "حسابك موقوف",
        dashboard: 'لوحة التحكم',
        campaigns: 'الحملات',
        settings: 'الإعدادات',
        create_new: 'إنشاء جديد',
        logout: 'تسجيل الخروج',
        welcome: 'مرحباً بك',
        // Navigation
        nav_features: 'الميزات',
        nav_how_it_works: 'آلية العمل',
        nav_pricing: 'الأسعار',
        nav_faq: 'الأسئلة الشائعة',
        get_started: 'ابدأ الآن',
        nav_login: 'تسجيل الدخول',
        // Dashboard
        nav_dashboard: 'نظرة عامة',
        nav_create: 'إنشاء حملة',
        nav_campaigns: 'حملاتي',
        nav_settings: 'الإعدادات',
        nav_leads: 'العملاء المحتملون',
        nav_branding: 'الهوية البصرية',
        nav_requests: 'طلبات التصميم',
        dashboard_welcome: 'نظرة عامة',
        // Create Campaign
        create_campaign_title: 'إنشاء حملة جديدة',
        create_live_preview: 'معاينة حية',
        create_action_launch: 'إطلاق الحملة',
        create_status_launching: 'جارٍ الإطلاق...',
        create_status_uploading_logo: 'جارٍ رفع الشعار...',
        create_status_uploading_bg: 'جارٍ رفع الخلفية...',
        create_powered_by: 'مشغل بواسطة The Win Spot',
        create_campaign_name_label: 'اسم الحملة',
        create_campaign_name_placeholder: 'مثال: عرض الصيف الخاص',
        create_game_selection_title: 'اختر لعبتك',
        create_branding_title: 'الهوية البصرية',
        create_branding_desc: 'اختر المظهر الذي يعبر عن علامتك التجارية.',
        create_branding_preset: 'اختر قالباً جاهزاً',
        create_branding_custom: 'تصميم مخصص',
        create_background_title: 'خلفية اللعبة',
        create_background_desc: 'اختر خلفية جذابة لشاشة اللعبة.',
        create_prizes_title: 'إدارة الجوائز',
        create_prizes_desc: 'حدد النسب المئوية للتحكم في فرص الفوز بكل جائزة.',
        create_social_requirements_title: 'متطلبات اللعب',
        create_social_requirements_desc: 'اطلب من عملائك التفاعل مع حساباتك على منصات التواصل قبل بدء اللعب.',
        prize_try_again: 'حظ أوفر المرة القادمة',
        game_spin_title: 'عجلة الحظ',
        game_spin_desc: 'اللعبة الكلاسيكية لضمان أعلى مستويات التفاعل.',
        game_scratch_title: 'امسح واربح',
        game_scratch_desc: 'متعة الاكتشاف الفوري للجوائز.',
        select_brand_preset: 'اختر قالب الهوية',
        upload_custom: 'رفع تصميم خاص',
        library: 'المكتبة',
        preview_title: 'حملتك',
        spin_button: 'أدِر العجلة',
        add_prize: 'إضافة جائزة',
        add_try_again: 'إضافة خيار "حظ أوفر"',
        total_weight: 'المجموع الإجمالي',
        // Campaigns Page
        campaigns_title: 'حملاتي',
        campaigns_subtitle: 'إدارة ومتابعة أداء حملاتك التفاعلية.',
        campaigns_new_button: 'حملة جديدة',
        campaigns_empty_title: 'لا توجد حملات حتى الآن',
        campaigns_empty_desc: 'أطلق أولى حملاتك التفاعلية وابدأ في بناء قاعدة عملائك.',
        campaigns_table_name: 'الاسم',
        campaigns_table_type: 'النوع',
        campaigns_table_status: 'الحالة',
        campaigns_table_leads: 'العملاء',
        campaigns_table_created: 'تاريخ الإنشاء',
        campaigns_table_actions: 'الإجراءات',
        // Leads Page
        leads_title: 'إدارة العملاء',
        leads_subtitle: 'عميلاً مسجلاً',
        leads_export_button: 'تصدير كملف CSV',
        leads_search_placeholder: 'البحث برقم الهاتف...',
        leads_filter_game: 'تصفية حسب اللعبة',
        leads_filter_all: 'جميع الألعاب',
        leads_table_phone: 'رقم الهاتف',
        leads_table_prize: 'الجائزة المكتسبة',
        leads_toast_no_leads: 'لا توجد بيانات للتصدير',
        leads_toast_exported: 'تم تصدير الملف بنجاح',
        leads_table_game: 'اللعبة',
        leads_table_date: 'التاريخ',
        leads_empty_title: 'لم يتم العثور على عملاء',
        leads_empty_desc: 'شارك حملتك لتبدأ في جمع بيانات عملائك.',
        // Branding Page
        branding_title_page: 'قوالب الهوية البصرية',
        branding_subtitle_page: 'أنشئ وأدِر قوالب علامتك التجارية لاستخدامها في حملاتك.',
        branding_create_button: 'إنشاء قالب',
        branding_empty_title: 'لا توجد قوالب مسجلة',
        branding_empty_desc: 'أنشئ أول قالب لعلامتك التجارية لتوحيد هويتك في جميع الألعاب.',
        branding_dialog_title: 'إنشاء قالب هوية جديد',
        branding_dialog_desc: 'أضف شعارك الخاص واختر ما يصل إلى 3 ألوان لتمييز هويتك.',
        branding_form_name_label: 'اسم القالب',
        branding_form_name_placeholder: 'مثال: ألوان حملة الصيف',
        branding_form_logo_label: 'الشعار',
        branding_form_colors_label: 'الألوان (3 كحد أقصى)',
        branding_form_primary_label: 'اللون الأساسي',
        branding_form_secondary_label: 'اللون الثانوي',
        branding_form_accent_label: 'لون التمييز',
        branding_preview_title: 'معاينة',
        branding_delete_dialog_title: 'تأكيد الحذف',
        branding_delete_dialog_desc: 'سيتم حذف "{name}" نهائياً. لا يمكن التراجع عن هذه الخطوة.',
        branding_delete_confirm: 'حذف القالب',
        branding_toast_created: 'تم إنشاء القالب بنجاح!',
        branding_toast_deleted: 'تم الحذف',
        // Dashboard Overview
        dashboard_stats_leads: 'إجمالي العملاء',
        dashboard_stats_active: 'الحملات النشطة',
        dashboard_stats_views: 'إجمالي المشاهدات',
        dashboard_stats_conversion: 'معدل التحويل',
        dashboard_quick_actions: 'إجراءات سريعة',
        dashboard_qa_create_title: 'إنشاء حملة',
        dashboard_qa_create_desc: 'أطلق حملة تسويقية جديدة',
        dashboard_qa_branding_title: 'الهوية البصرية',
        dashboard_qa_branding_desc: 'تخصيص ألوان وشعار علامتك',
        dashboard_qa_leads_title: 'عرض العملاء',
        dashboard_qa_leads_desc: 'إدارة وتصدير قاعدة عملائك',
        dashboard_chart_leads: 'نمو قاعدة العملاء',
        dashboard_chart_leads_desc: 'خلال آخر 30 يوماً',
        dashboard_top_campaigns: 'أفضل الحملات أداءً',
        dashboard_recent_activity: 'أحدث النشاطات',
        dashboard_no_activity: 'لا يوجد نشاط حديث. ستظهر تفاصيل عملائك الجدد هنا.',
        dashboard_no_data: 'لا توجد بيانات متاحة',
        // Settings Page
        settings_title: 'إعدادات الحساب',
        settings_subtitle: 'إدارة ملفك الشخصي، الأمان، وتفاصيل الاشتراك.',
        settings_profile_title: 'الملف الشخصي',
        settings_profile_desc: 'معلومات نشاطك التجاري',
        settings_business_name: 'اسم النشاط التجاري',
        settings_phone: 'رقم الهاتف',
        settings_email: 'البريد الإلكتروني',
        settings_save_button: 'حفظ التعديلات',
        settings_security_title: 'الأمان',
        settings_security_desc: 'إدارة وتغيير كلمة المرور',
        settings_current_password: 'كلمة المرور الحالية',
        settings_new_password: 'كلمة المرور الجديدة',
        settings_confirm_password: 'تأكيد كلمة المرور',
        settings_change_password: 'تحديث كلمة المرور',
        settings_subscription_title: 'الاشتراك',
        settings_subscription_desc: 'إدارة باقتك الحالية وتفاصيل الفواتير',
        settings_danger_zone: 'منطقة الخطر',
        settings_delete_account: 'حذف الحساب',
        // Hero
        hero_badge: 'عرض تجريبي مباشر',
        hero_title_1: 'ضاعف عدد عملائك المحتملين من خلال',
        hero_title_highlight: 'الحملات التسويقية التفاعلية.',
        hero_subtitle: 'حوّل زوارك العاديين إلى عملاء مهتمين يتفاعلون معك. صمم ألعاباً جذابة مثل عجلة الحظ وبطاقات الخدش في ثوانٍ معدودة.',
        hero_cta_plans: 'اكتشف الباقات والأسعار',
        hero_cta_demo: 'شاهد العرض التجريبي',
        hero_watch_demo: 'شاهد كيف تعمل المنصة',
        hero_trust_badge: 'أكثر من 1000 نشاط تجاري يحققون نمواً متسارعاً بفضل ألعابنا',
        hero_stat_1: '89% معدل التفاعل',
        hero_stat_2: 'زيادة 3.5 أضعاف في العملاء',
        hero_stat_3: 'إعداد في 30 ثانية',
        // Sections
        trusted_by: 'علامات تجارية رائدة تثق بنا',
        features_title: 'لا تضيّع 98% من زوارك بعد اليوم.',
        features_desc: 'أصبحت النوافذ المنبثقة التقليدية بلا جدوى. التسويق بالألعاب يغير هذه المعادلة تماماً، حيث يحوّل الزوار العابرين إلى مشاركين متحمسين يقدمون بيانات اتصالهم بكل سرور من أجل فرصة للفوز.',
        features_list_1: 'مضاعفة معدلات التحويل من 3 إلى 4 مرات',
        features_list_2: 'جمع أرقام واتساب حقيقية وموثقة 100%',
        features_list_3: 'خلق تفاعل وحماس فوري لدى عملائك',
        features_label: 'التحدي الحقيقي',
        features_without_title: 'بدون The Win Spot',
        features_without_1: 'معدل تحويل لا يتجاوز 2%',
        features_without_2: 'تجاهل تام للنوافذ والنماذج',
        features_without_3: 'زوار يغادرون بلا عودة',
        features_with_title: 'مع The Win Spot',
        features_with_1: 'معدل تحويل يتخطى 12%',
        features_with_2: 'تفاعل استثنائي عبر اللعب',
        features_with_3: 'أرقام واتساب موثوقة وجاهزة',
        features_stat_number: '98%',
        features_stat_label: 'من الزوار يضيعون إذا لم تستخدم التسويق التفاعلي',
        process_title: 'كيف تعمل المنصة؟',
        process_step_1_title: 'امسح الرمز أو انقر',
        process_step_1_desc: 'يقوم العميل بمسح رمز الاستجابة السريعة (QR) داخل متجرك، أو النقر على رابط تشاركه عبر الإنترنت — دون الحاجة لتحميل أي تطبيق.',
        process_step_2_title: 'العب واربح',
        process_step_2_desc: 'يقومون بتدوير العجلة أو خدش البطاقة للفوز بالجوائز — متعة فورية وتفاعل لا مثيل له.',
        process_step_3_title: 'تأكيد الرقم والاستلام',
        process_step_3_desc: 'لاستلام الجائزة، يُدخل العميل رقم الواتساب الخاص به ليتم التحقق منه فوراً. وهكذا تكسب عميلاً حقيقياً يمكن التواصل معه.',
        use_cases_title: 'مصممة لتناسب جميع الأنشطة التجارية',
        use_cases_subtitle: 'اكتشف كيف تستخدم الشركات المشابهة لك حملاتنا التفاعلية لمضاعفة مبيعاتها.',
        use_case_1_title: 'المقاهي وصالونات الشاي',
        use_case_1_desc: 'حوّل كل استراحة قهوة إلى فرصة لكسب ولاء عميل جديد. قدّم مشروبات مجانية أو نقاط مكافآت من خلال تجارب لعب تفاعلية.',
        use_case_1_outcome: 'متوسط زيادة قدرها 3.5 أضعاف في قاعدة بيانات العملاء خلال 30 يوماً.',
        use_case_2_title: 'المطاعم',
        use_case_2_desc: 'اجذب انتباه زبائنك وهم جالسون على طاولاتهم. اجعلهم يلعبون لفرصة الفوز بحلوى، خصم للزيارة القادمة، أو أطباق حصرية.',
        use_case_2_outcome: '87% معدل استلام الجوائز مع أرقام واتساب موثقة.',
        use_case_3_title: 'متاجر التجزئة',
        use_case_3_desc: 'حوّل المتسوقين العابرين إلى زبائن دائمين. أضف لمسة من التشويق لتجربة التسوق مع عروض الربح الفوري.',
        use_case_3_outcome: 'زيادة بنسبة 42% في معدل زيارات العودة من قِبل المشاركين في الألعاب.',
        testimonials_title: 'علامات تجارية صاعدة تثق بخدماتنا',
        testimonial_text: '"لقد غيّرت هذه الأداة استراتيجيتنا بالكامل. نمت قاعدة بياناتنا بنسبة 500% في شهر واحد فقط!"',
        testimonial_author: 'سارة جينكينز',
        testimonial_role: 'مديرة التسويق',
        pricing_title: 'باقات واضحة وبسيطة',
        pricing_subtitle: 'اختر الباقة التي تناسب حجم وطموح مشروعك.',
        pricing_6months: 'كل 6 أشهر',
        pricing_annual: 'سنوياً',
        pricing_most_popular: 'الأكثر طلباً',
        pricing_save_20: 'وفّر 20% فوراً',
        pricing_billed_annually: 'تُدفع سنوياً',
        pricing_desc_monthly: 'الخيار الأمثل لاختبار المنصة.',
        pricing_desc_6months: 'أفضل قيمة للحملات الترويجية المركزة.',
        pricing_desc_annual: 'للأنشطة التجارية التي تبحث عن استثمار طويل الأمد.',
        pricing_label_6months: 'وفّر ~15%',
        pricing_label_annual: 'وفّر ~25%',
        pricing_cta_monthly: 'اختر الباقة الشهرية',
        pricing_cta_6months: 'ابدأ الآن',
        pricing_cta_annual: 'اختر الباقة السنوية',
        pricing_feat_5_campaigns: '5 حملات نشطة',
        pricing_feat_100_campaigns: '100 حملة نشطة',
        pricing_feat_1000_leads: '1,000 عميل شهرياً',
        pricing_feat_no_branding: 'بدون تخصيص الهوية البصرية',
        pricing_feat_1_credit: 'رصيد تصميم واحد',
        pricing_feat_6_credits: '6 أرصدة تصميم',
        pricing_feat_12_credits: '12 رصيد تصميم',
        pricing_feat_unlimited_campaigns: 'حملات غير محدودة',
        pricing_feat_10k_leads: '10,000 عميل شهرياً',
        pricing_feat_remove_branding: 'إزالة شعار المنصة (العلامة البيضاء)',
        pricing_feat_priority_support: 'أولوية في الدعم الفني',
        pricing_feat_all_pro: 'جميع ميزات الباقة الاحترافية',
        pricing_feat_unlimited_leads: 'عدد لا محدود من العملاء',
        pricing_feat_dedicated_manager: 'مدير حساب مخصص',
        dashboard_stats_credits: 'أرصدة التصميم المتاحة',
        free_trial_title: 'هل لديك استفسارات؟ دعنا نتحدث.',
        free_trial_desc: 'احجز جلسة توضيحية سريعة لمدة 15 دقيقة. سنشرح لك كيفية عمل المنصة ونقوم بإعداد حسابك التجريبي المجاني.',
        start_trial: 'ابدأ تجربتك المجانية',
        faq_title: 'الأسئلة الشائعة',
        faq_subtitle: 'كل ما تحتاج لمعرفته حول The Win Spot.',
        final_cta_title: 'هل أنت مستعد لمضاعفة مبيعاتك بالألعاب؟',
        final_cta_subtitle: 'انضم إلى أكثر من 1000 تاجر يعتمدون على The Win Spot لتحقيق أرقام قياسية.',
        faq_q_1: 'كيف تضمنون أن أرقام الواتساب المُدخلة حقيقية؟',
        faq_a_1: 'نقوم بإرسال رمز تحقق (OTP) إلى رقم الواتساب الذي أدخله العميل. يُشترط إدخال هذا الرمز لاستلام الجائزة، مما يضمن لك الحصول على أرقام حقيقية وموثقة بنسبة 100% في قاعدة بياناتك.',
        faq_q_2: 'هل يُشترط على العملاء مسح رمز (QR) للعب؟',
        faq_a_2: 'لا! فرغم فعالية رموز QR داخل المتاجر، يمكنك أيضاً مشاركة روابط مباشرة عبر وسائل التواصل الاجتماعي، البريد الإلكتروني، أو حتى تضمين اللعبة مباشرة في موقعك الإلكتروني لضمان أقصى انتشار ممكن.',
        faq_q_3: 'كيف تمنعون التلاعب أو اللعب المتكرر من نفس الشخص؟',
        faq_a_3: 'نعتمد على تقنيات متقدمة مثل البصمة الرقمية للجهاز (Device Fingerprinting)، وتتبع عنوان IP، لضمان حصول كل مستخدم على فرصة واحدة فقط للعب في كل حملة.',
        faq_q_4: 'هل يمكنني تصميم اللعبة لتتوافق مع هوية علامتي التجارية؟',
        faq_a_4: 'بكل تأكيد! يمكنك رفع شعارك، واختيار ألوانك الخاصة، وتعديل نصوص الجوائز، وحتى إضافة صور خلفية مخصصة. اللعبة ستعكس هويتك بالكامل.',
        faq_q_5: 'لدي فروع متعددة، هل يدعم النظام ذلك؟',
        faq_a_5: 'نعم! يمكنك تخصيص حملة مستقلة لكل فرع، أو إطلاق حملة موحدة تشمل كافة الفروع. كما تتيح لك لوحة التحكم تتبع أداء كل فرع على حدة.',
        faq_q_6: 'كيف يمكنني سحب بيانات العملاء التي تم جمعها؟',
        faq_a_6: 'يمكنك تصدير بيانات عملائك في أي وقت كملف CSV. كما نوفر إمكانية الربط المباشر مع أنظمة (CRM) الشهيرة عبر واجهة (API) الخاصة بنا أو عبر Zapier.',
        faq_q_7: 'ما هي باقات الأسعار؟ وهل تتوفر فترة تجريبية؟',
        faq_a_7: 'نوفر باقات شهرية، نصف سنوية، وسنوية تبدأ من 29 دولاراً شهرياً. ويحصل كل حساب جديد على تجربة مجانية لمدة 7 أيام تتيح الوصول الكامل للميزات الاحترافية، دون الحاجة لبطاقة ائتمانية.',
        faq_q_8: 'هل تتوفر لعبة "امسح واربح" (Scratch Card)؟',
        faq_a_8: 'نعم! لعبة بطاقات الخدش متاحة بالكامل إلى جانب عجلة الحظ. وكلا اللعبتين تدعمان التخصيص الكامل وتضمنان معدلات تفاعل استثنائية.',
        faq_q_9: 'هل نظامكم متوافق مع قوانين حماية البيانات (GDPR)؟',
        faq_a_9: 'نحن ملتزمون تماماً بقوانين GDPR و CCPA. يُشترط على جميع اللاعبين الموافقة على شروطك قبل بدء اللعب، ونوفر أدوات متكاملة لحذف أو تصدير البيانات لتلبية طلبات المستخدمين.',
        faq_q_10: 'كيف يمكنني الحصول على المساعدة في حال واجهت أي مشكلة؟',
        faq_a_10: 'نوفر دعماً فنياً عبر البريد الإلكتروني لجميع الباقات. أما مشتركو الباقات نصف السنوية والسنوية، فيحصلون على دعم ذي أولوية قصوى ومدير حساب مخصص، بمتوسط سرعة استجابة لا يتجاوز 4 ساعات.',
        // Section Labels
        section_label_process: 'آلية عمل مبسطة من 3 خطوات',
        section_label_use_cases: 'تطبيقات عملية',
        section_label_testimonials: 'قصص نجاح',
        section_label_pricing: 'باقات الأسعار',
        // Process
        process_subtitle: 'من مسحة الكاميرا إلى الحصول على عميل موثق — العملية لا تستغرق سوى 30 ثانية.',
        process_step_1_mini_title: 'رمز QR / رابط',
        process_step_1_mini_desc: 'داخل المتجر أو عبر الإنترنت',
        process_step_2_mini_title: 'عجلة / بطاقة خدش',
        process_step_2_mini_desc: 'تجربة لعب تفاعلية',
        process_step_3_mini_title: 'عميل حقيقي',
        process_step_3_mini_desc: 'رقم موثق عبر واتساب',
        process_cta: 'ابدأ في بناء قاعدة عملائك',
        // Use Cases
        use_case_1_tag: 'مثالي للزوار العابرين',
        use_case_2_tag: 'مثالي للزبائن داخل المطعم',
        use_case_3_tag: 'مثالي للفعاليات والمتاجر',
        use_case_1_prize_1: 'قهوة مجانية',
        use_case_1_prize_2: 'خصم 10%',
        use_case_1_prize_3: 'اشتر 1 واحصل على 1',
        use_case_2_prize_1: 'حلوى مجانية',
        use_case_2_prize_2: 'خصم 15% للزيارة القادمة',
        use_case_2_prize_3: 'قائمة مأكولات خاصة',
        use_case_3_prize_1: 'خصم 20% فوري',
        use_case_3_prize_2: 'هدية مجانية',
        use_case_3_prize_3: 'رصيد مشتريات',
        use_case_1_stat: 'نمو بـ 3.5 أضعاف',
        use_case_1_stat_desc: 'في قاعدة العملاء خلال شهر',
        use_case_2_stat: '87% معدل استلام',
        use_case_2_stat_desc: 'بأرقام واتساب حقيقية',
        use_case_3_stat: 'زيادة 42% في العودة',
        use_case_3_stat_desc: 'عودة الزبائن بعد اللعب',
        use_cases_stat_1_value: '10+',
        use_cases_stat_1_label: 'قطاعات تجارية مختلفة',
        use_cases_stat_2_value: '30ث',
        use_cases_stat_2_label: 'متوسط وقت إعداد اللعبة',
        use_cases_stat_3_value: '89%',
        use_cases_stat_3_label: 'متوسط معدل التفاعل',
        // Testimonials
        testimonials_subtitle: 'نتائج ملموسة من علامات تجارية تعتمد على منصتنا يومياً.',
        testimonial_1_text: 'اعتمدنا حملة "عجلة الحظ" خلال أسبوع افتتاح المقهى. وفي غضون 5 أيام فقط، نجحنا في جمع',
        testimonial_1_highlight: 'أكثر من 800 رقم وبريد إلكتروني',
        testimonial_1_suffix: ' ولاحظنا زيادة بنسبة 40% في حركة الزوار. أحب العملاء طابع الألعاب — لقد جعل التجربة بأكملها تبدو مشوقة ومجزية.',
        testimonial_1_name: 'سارة ليموان',
        testimonial_1_role: 'صاحبة مقهى · الدار البيضاء',
        testimonial_1_time: 'منذ أسبوعين',
        testimonial_2_text: 'بصراحة، كنت متردداً في البداية. لكن الاعتماد على رمز الاستجابة السريعة (QR) غيّر كل شيء في مطعمنا. يقوم العملاء بالمسح واللعب وهم جالسون على طاولاتهم، ونحن نحصل على بياناتهم فوراً. وفوق ذلك،',
        testimonial_2_highlight: 'قفزت تقييماتنا على جوجل من 45 إلى أكثر من 210',
        testimonial_2_suffix: ' خلال شهرين. العائد على الاستثمار يتحدث عن نفسه.',
        testimonial_2_name: 'مارك دوبون',
        testimonial_2_role: 'صاحب مطعم · مراكش',
        testimonial_2_time: 'منذ شهر',
        testimonial_3_text: 'حل مثالي لفعالياتنا التسويقية المؤقتة! استغرق إعداد اللعبة دقائق معدودة، وبدت العجلة بألوان علامتنا التجارية في غاية الأناقة. الحصيلة كانت',
        testimonial_3_highlight: 'أكثر من 1,200 عميل محتمل',
        testimonial_3_suffix: ' خلال ثلاث فعاليات في عطلات نهاية الأسبوع. أمنيتي الوحيدة هي توفير المزيد من قوالب الألعاب — هذا هو طلبي البسيط الوحيد!',
        testimonial_3_name: 'أمينة الفاسي',
        testimonial_3_role: 'مديرة التسويق · الرباط',
        testimonial_3_time: 'منذ 3 أسابيع',
        testimonials_aggregate: 'بناءً على تقييمات أكثر من 50 نشاطاً تجارياً',
        // Pricing
        pricing_trust_line: 'بدون رسوم خفية · إلغاء في أي وقت · دفع آمن ومشفر',
        pricing_guarantee: 'ضمان استرداد الأموال خلال 30 يوماً لجميع الباقات',
        pricing_plan_starter: 'الباقة الأساسية',
        pricing_plan_professional: 'الباقة الاحترافية',
        pricing_plan_business: 'باقة الأعمال',
        pricing_included: 'تتضمن هذه الباقة:',
        pricing_everything_pro: 'جميع ميزات الباقة الاحترافية، بالإضافة إلى:',
        pricing_save_detail_6m: '~416 درهم/شهرياً — وفّر 15%',
        pricing_save_detail_annual: '~375 درهم/شهرياً — وفّر 25%',
        pricing_feat_qr_gen: 'توليد رموز (QR) غير محدودة',
        pricing_feat_basic_analytics: 'تقارير وإحصائيات أساسية',
        pricing_feat_email_support: 'دعم فني عبر البريد الإلكتروني',
        pricing_feat_custom_branding_2: 'تخصيص كامل للهوية البصرية',
        pricing_feat_priority_support_2: 'دعم فني ذو أولوية',
        pricing_feat_priority_email: 'استجابة سريعة عبر البريد',
        pricing_feat_advanced_analytics: 'تقارير تحليلية متقدمة',
        pricing_feat_custom_qr: 'رموز (QR) مخصصة بشعارك',
        pricing_feat_ab_testing: 'اختبار الحملات (A/B Testing)',
        pricing_feat_phone_chat: 'دعم مباشر عبر الهاتف والدردشة',
        pricing_feat_api_access: 'ربط برمجي عبر (API)',
        pricing_feat_white_label: 'ميزة العلامة البيضاء (بدون شعارنا)',
        pricing_feat_multi_location: 'إدارة مركزية للفروع المتعددة',
        pricing_feat_custom_integrations: 'ربط مخصص مع أنظمتك الخاصة',
        pricing_new_badge: 'جديد',
        pricing_per_month: '/شهرياً',
        pricing_per_6months: '/كل 6 أشهر',
        // Flyer Showcase
        showcase_label: 'عِش التجربة بنفسك',
        showcase_title: 'من مسحة الكاميرا إلى الفوز',
        showcase_subtitle: 'شاهد كيف يتفاعل عملاؤك مع ملصقاتنا الإعلانية الجذابة وتجارب اللعب الانسيابية التي نقدمها.',
        showcase_1_badge: 'العطور ومستحضرات التجميل',
        showcase_1_title: 'Twin Fragrance',
        showcase_1_desc: 'عجلة حظ ذهبية فاخرة تعكس الرقي الذي تتميز به علامة العطور. يقوم العملاء بمسح الملصق الأنيق ليلعبوا فوراً ويحظوا بفرصة الفوز بهدية حصرية.',
        showcase_2_badge: 'التعليم والمكتبات',
        showcase_2_title: 'Library El Ihssane',
        showcase_2_desc: 'بطاقة خدش رقمية تفاعلية صُممت خصيصاً لمواكبة عروض العودة إلى المدارس. بمجرد مسح الملصق، يبدأ العميل بتمرير إصبعه لاكتشاف جائزته.',
        showcase_3_badge: 'المطاعم والمقاهي',
        showcase_3_title: 'Crusty Chicken',
        showcase_3_desc: 'عجلة حظ بتصميم شهي يحمل هوية علامتك التجارية، لتحويل العملاء الجائعين إلى زبائن دائمين. امسح رمز QR الموجود على الطاولة للفوز بطبق جانبي أو مشروب مجاني.',
        // Free Trial Form
        ft_title: 'اطلب نسختك التجريبية المجانية',
        ft_subtitle: 'أكمل النموذج أدناه وسيتولى فريقنا إعداد حملتك التفاعلية الأولى.',
        ft_full_name: 'الاسم الكامل',
        ft_phone: 'رقم الهاتف / الواتساب',
        ft_business_name: 'اسم النشاط (مقهى / مطعم / متجر)',
        ft_city: 'المدينة',
        ft_business_type: 'مجال النشاط التجاري',
        ft_type_cafe: 'مقهى',
        ft_type_restaurant: 'مطعم',
        ft_type_store: 'متجر تجزئة',
        ft_type_beauty: 'صالون تجميل / عناية',
        ft_type_gym: 'نادي رياضي',
        ft_type_other: 'مجال آخر',
        ft_type_other_placeholder: 'يرجى تحديد مجال نشاطك',
        ft_biggest_challenge: 'أكبر تحدي يواجهك حالياً',
        ft_chal_retention: 'الحفاظ على ولاء العملاء',
        ft_chal_google: 'زيادة التقييمات على جوجل',
        ft_chal_data: 'جمع بيانات العملاء',
        ft_chal_followers: 'زيادة التفاعل والمتابعين',
        ft_chal_other: 'تحدي آخر',
        ft_chal_other_placeholder: 'صف التحدي الذي تبحث عن حل له',
        ft_submit: 'ابدأ تجربتك المجانية',
        ft_submitting: 'جارٍ إرسال الطلب...',
        ft_success: 'تم الاستلام بنجاح! سنتواصل معك في أقرب وقت.',
        ft_error: 'حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.',
        // Advanced Analytics
        analytics_title: 'تحليلات متقدمة',
        analytics_subtitle: 'نظرة شاملة ودقيقة لأداء حملاتك',
        analytics_unlock_title: 'افتح ميزة التحليلات المتقدمة',
        analytics_unlock_desc: 'التحليلات المتقدمة متاحة في باقات النمو (Growth) والأعمال (Business). قم بالترقية للوصول إلى تتبع دقيق للعب، معدلات الفوز والخسارة، وتوزيع الجوائز، والمزيد.',
        analytics_upgrade_btn: 'ترقية الباقة',
        analytics_back_btn: 'العودة للوحة التحكم',
        analytics_feat_play: 'تتبع اللعب',
        analytics_feat_play_desc: 'إحصائيات اللعب بمرور الوقت',
        analytics_feat_win: 'معدل الفوز/الخسارة',
        analytics_feat_win_desc: 'تفاصيل لكل حملة',
        analytics_feat_prize: 'تحليل الجوائز',
        analytics_feat_prize_desc: 'رسوم بيانية لتوزيع الجوائز',
        analytics_total_plays: 'إجمالي مرات اللعب',
        analytics_total_plays_desc: 'جلسات اللعب المسجلة',
        analytics_win_rate: 'معدل الفوز',
        analytics_win_rate_desc: 'الألعاب التي انتهت بفوز',
        analytics_redemption_rate: 'معدل استلام الجوائز',
        analytics_redemption_rate_desc: 'الجوائز التي تم استلامها فعلياً',
        analytics_email_capture: 'جمع البريد الإلكتروني',
        analytics_email_capture_desc: 'العملاء الذين قدموا بريدهم',
        analytics_chart_plays: 'الألعاب بمرور الوقت',
        analytics_chart_plays_desc: 'حجم اللعب اليومي للفترة المحددة',
        analytics_chart_winloss: 'مقارنة بين الفوز والخسارة',
        analytics_no_data: 'لا توجد بيانات حتى الآن',
        analytics_top_campaigns: 'أفضل الحملات أداءً',
        analytics_top_campaigns_desc: 'أفضل 10 حملات من حيث عدد العملاء',
        analytics_no_campaigns: 'لا توجد بيانات حملات لهذه الفترة',
        analytics_table_campaign: 'الحملة',
        analytics_table_views: 'المشاهدات',
        analytics_table_plays: 'المرات الملعوبة',
        analytics_table_leads: 'العملاء',
        analytics_table_conversion: 'التحويل',
        analytics_table_winrate: 'معدل الفوز',
        analytics_chart_prize: 'توزيع الجوائز',
        analytics_chart_prize_desc: 'أكثر 6 جوائز تم منحها',
        analytics_game_type: 'مقارنة أنواع الألعاب',
        analytics_game_type_desc: 'تقسيم العملاء حسب اللعبة',
        analytics_spin_to_win: 'عجلة الحظ',
        analytics_scratch_and_win: 'امسح واربح',
        analytics_loading_chart: 'جارٍ تحميل الرسم البياني...',
        analytics_range_7d: 'آخر 7 أيام',
        analytics_range_30d: 'آخر 30 يوماً',
        analytics_range_90d: 'آخر 90 يوماً',
        analytics_range_all: 'كل الأوقات',
        analytics_wins: 'فوز',
        analytics_losses: 'خسارة',
        // Per-campaign Analytics
        campaign_analytics_back: 'العودة للحملات',
        campaign_analytics_views: 'المشاهدات',
        campaign_analytics_plays: 'المرات الملعوبة',
        campaign_analytics_leads: 'العملاء',
        campaign_analytics_win_rate: 'معدل الفوز',
        campaign_analytics_redemption: 'الاستلام',
        campaign_analytics_chart_leads: 'نمو العملاء',
        campaign_analytics_chart_leads_desc: 'خلال آخر 30 يوماً',
        campaign_analytics_funnel: 'قمع التحويل',
        campaign_analytics_funnel_desc: 'من المشاهدة إلى استلام الجائزة',
        campaign_analytics_prize_dist: 'توزيع الجوائز',
        campaign_analytics_prize_dist_desc: 'أكثر الجوائز فوزاً',
        campaign_analytics_recent_leads: 'أحدث العملاء',
        campaign_analytics_recent_leads_desc: 'آخر {recentLeads.length} عملاء من إجمالي {totalLeads}',
        campaign_analytics_no_leads: 'لم يتم جمع أي عملاء لهذه الحملة بعد',
        campaign_analytics_recent_last: 'آخر ',
        campaign_analytics_recent_of: ' من إجمالي ',
        campaign_analytics_recent_total: ' عميلاً',
        campaign_analytics_table_phone: 'رقم الهاتف',
        campaign_analytics_table_prize: 'الجائزة',
        campaign_analytics_table_result: 'النتيجة',
        campaign_analytics_table_redeemed: 'تم الاستلام',
        campaign_analytics_table_date: 'التاريخ',
        campaign_analytics_badge_won: 'فاز',
        campaign_analytics_badge_lost: 'خسر',
        campaign_analytics_badge_yes: 'نعم',
        campaign_analytics_badge_no: 'لا',
        // Onboarding Modal
        ob_step1_title: 'مرحباً بك في The Win Spot',
        ob_step1_text: "أنت على بُعد دقائق من تحويل كل زائر إلى عميل. دعنا نجهز حسابك.",
        ob_step1_btn: 'ابدأ الآن',
        ob_step2_title: 'اجعلها تعبر عنك',
        ob_step2_text: 'أضف شعارك وألوانك. يجب أن تعكس حملاتك هويتك أنت، وليس هويتنا.',
        ob_next: 'التالي',
        ob_step3_title: 'انطلق في دقائق',
        ob_step3_text: "اختر عجلة الحظ أو بطاقة الخدش، حدد جوائزك، وشارك رمز الاستجابة السريعة (QR). بهذه البساطة.",
        ob_step4_title: "أنت جاهز تماماً!",
        ob_step4_text: 'شارك رمز الـ QR في أي مكان — اطبعه، انشره، أو أرسله. كل مسحة هي عميل محتمل.',
        ob_start_winning: 'ابدأ في حصد العملاء',
        ob_skip: 'تخطي',
        ob_saving: 'جارٍ الحفظ...',
        // Pricing
        pricing_downgrade_title: 'تأكيد تغيير الباقة',
        pricing_downgrade_desc_part1: 'هل أنت متأكد أنك تريد النزول إلى باقة ',
        pricing_downgrade_desc_part2: "؟ ستفقد الوصول إلى الميزات المتقدمة في نهاية دورتك الحالية.",
        pricing_downgrade_cancel: 'إلغاء',
        pricing_downgrade_confirm: 'تأكيد التغيير',
        pricing_save_17: 'وفر 17%',
        pricing_current_plan: 'الباقة الحالية',
        pricing_upgrade: 'ترقية إلى ',
        pricing_downgrade: 'تخفيض إلى ',
        pricing_choose_growth: 'اختر باقة النمو',
        pricing_get_plan: 'احصل على ',
        pricing_includes: 'تتضمن',
        pricing_everything_growth: 'كل ميزات باقة النمو، بالإضافة إلى',
        pricing_soon: 'قريباً',
        // Choose Plan
        choose_plan_title: 'خطوة أخيرة قبل الإطلاق',
        choose_plan_subtitle: 'اختر باقة مدفوعة أو اطلب تجربة مجانية لمدة 7 أيام. يمكنك الإلغاء في أي وقت.',
        choose_plan_free_badge: 'مجاني',
        choose_plan_free_title: 'تجربة مجانية لمدة 7 أيام',
        choose_plan_free_desc: 'جرب المنصة، لا حاجة لبطاقة بنكية',
        choose_plan_free_duration: '/ 7 أيام',
        choose_plan_requesting: 'جارٍ تقديم الطلب...',
        choose_plan_request_btn: 'اطلب تجربتك المجانية',
        choose_plan_includes: 'تتضمن',
        choose_plan_feat_1: 'حملة واحدة نشطة',
        choose_plan_feat_2: 'إنشاء رموز QR',
        choose_plan_feat_3: 'تحليلات أساسية',
        choose_plan_feat_4: 'شرط المتابعة (Social Gate)',
        choose_plan_feat_5: 'تخصيص الهوية البصرية',
        choose_plan_feat_6: 'أرصدة تصميم إعلانات',
        choose_plan_footer: 'جميع الأسعار بالدرهم المغربي. إلغاء في أي وقت. لا توجد رسوم خفية.',
        // Campaign Edit / Create
        scratch_card_locked: 'متاح في باقات النمو (Growth) والأعمال (Business)',
        // Design Request Tooltip
        design_req_tooltip_loading: 'جارٍ التحميل...',
        design_req_tooltip_credits: 'اطلب تصميماً (متبقي {credits} رصيد)',
        design_req_tooltip_unlimited: 'اطلب تصميماً (أرصدة غير محدودة)',
        design_req_tooltip_empty: 'لا يوجد رصيد متبقي',
        // Plans & Features
        plan_starter: 'الأساسية (Starter)',
        plan_growth: 'النمو (Growth)',
        plan_business: 'الأعمال (Business)',
        plan_starter_desc: 'الأفضل لتجربة المنصة',
        plan_growth_desc: 'الأفضل للشركات التي تنمو',
        plan_business_desc: 'الخيار الاحترافي',
        plan_feat_active_5: '5 حملات نشطة',
        plan_feat_active_20: '20 حملة نشطة',
        plan_feat_active_unlimited: 'حملات غير محدودة',
        plan_feat_qr: 'إنشاء رموز QR',
        plan_feat_analytics_basic: 'إحصائيات أساسية',
        plan_feat_analytics_adv: 'تحليلات متقدمة',
        plan_feat_analytics_camp: 'تحليلات مفصلة لكل حملة',
        plan_feat_social_gate: 'بوابة المتابعة (انستغرام/جوجل/تيك توك)',
        plan_feat_branding: 'تخصيص الهوية البصرية',
        plan_feat_white_label: 'علامة بيضاء (بدون شعارنا)',
        plan_feat_success_mgr: 'مدير حساب مخصص',
        plan_feat_support_wa: 'دعم مباشر عبر الهاتف وواتساب',
        plan_feat_remove_brand: 'إزالة شعار The Win Spot',
        plan_feat_credits_1: 'رصيد تصميم واحد سنوياً',
        plan_feat_credits_4: '4 أرصدة تصميم سنوياً',
        plan_feat_credits_10: '10 أرصدة تصميم سنوياً',
        plan_badge_popular: 'الأكثر طلباً',
        pricing_monthly: 'شهرياً',
        pricing_yearly: 'سنوياً',
        pricing_billed_as: 'تُدفع ',
        pricing_per_year: ' درهم/سنوياً',
        pricing_toast_success: 'تم تحديث الباقة بنجاح!',
        pricing_toast_error: 'حدث خطأ أثناء تحديث الباقة',
        pricing_everything_starter: 'جميع ميزات الباقة الأساسية، بالإضافة إلى',
        settings_placeholder_email: "you@example.com",
        settings_placeholder_phone: "رقم الهاتف",
        settings_placeholder_company: "اسم شركتك",
        requests_dialog_yes_cancel: "نعم، إلغاء الطلب",
        requests_dialog_keep: "لا، الاحتفاظ بالطلب",
        requests_dialog_refund_note: "سيتم استرداد رصيد التصميم الخاص بك فورًا إلى حسابك.",
        requests_dialog_desc: "سيؤدي هذا إلى إلغاء طلب تصميم المنشور الإعلاني الاحترافي الخاص بك. لا يمكنك التراجع عن هذا الإجراء.",
        requests_dialog_title: "هل أنت متأكد تمامًا؟",
        requests_file_unavailable: "الملف غير متوفر",
        requests_action_download: "تحميل PDF",
        requests_action_cancel: "إلغاء الطلب",
        requests_table_final_design: "التصميم النهائي",
        requests_table_submitted: "تم التقديم",
        requests_table_status: "الحالة",
        requests_table_domain: "مجال العمل",
        requests_table_campaign: "الحملة",
        requests_view_campaigns_btn: "عرض الحملات",
        requests_empty_desc: "هل تحتاج إلى تصميم منشور إعلاني احترافي جميل لحملاتك؟ اطلب واحدًا باستخدام أرصدة التصميم الخاصة بك داخل تبويب الحملات.",
        requests_empty_title: "لا توجد طلبات تصميم بعد",
        requests_subtitle: "إدارة طلبات تصميم المنشورات الإعلانية الاحترافية الخاصة بك وتنزيل ملفات PDF المكتملة.",
        requests_title: "طلبات التصميم",
        requests_toast_cancel_failed: "فشل إلغاء الطلب: ",
        requests_toast_cancelled: "تم إلغاء الطلب بنجاح!",
        requests_status_unknown: "غير معروف",
        requests_status_cancelled: "ملغى",
        requests_status_rejected: "مرفوض",
        requests_status_completed: "مكتمل",
        requests_status_working: "قيد العمل",
        requests_status_pending: "قيد الانتظار",
        requests_toast_load_failed: "فشل تحميل طلبات التصميم.",
        branding_delete_warning_desc: "سيؤدي الحذف إلى فصل هذا الإعداد المسبق عن الحملات المذكورة أعلاه. ستحتفظ ببيانات الهوية البصرية الحالية الخاصة بها.",
        branding_delete_warning: "⚠️ هذا الإعداد المسبق مستخدم في {count} حملة{plural}:",
        branding_color_accent_title: "اللون المميز",
        branding_color_secondary_title: "ثانوي",
        branding_color_primary_title: "أساسي",
        branding_color_suffix: "لون",
        branding_colors_suffix: "ألوان",
        branding_checking_usage: "جاري التحقق من الاستخدام...",
        branding_delete_detach: "حذف وفصل",
        bg_preset_target: "نمط الهدف",
        bg_preset_restaurant: "مطعم فاخر",
        bg_preset_play_2: "مرح 2",
        bg_preset_play_1: "مرح 1",
        bg_preset_pizza: "مطعم بيتزا",
        bg_preset_gym_4: "نادي رياضي 4",
        bg_preset_gym_3: "نادي رياضي 3",
        bg_preset_gym_2: "نادي رياضي 2",
        bg_preset_gym_1: "نادي رياضي 1",
        bg_preset_coffee_2: "مقهى 2",
        bg_preset_coffee_1: "مقهى 1",
        bg_preset_cakes: "حلويات وكعك",
        bg_preset_burger: "مطعم برجر",
        bg_preset_barber_3: "صالون حلاقة 3",
        bg_preset_barber_2: "صالون حلاقة 2",
        bg_preset_barber_1: "صالون حلاقة 1",
        category_other: "آخر",
        category_play: "مرح",
        category_gym: "نادي رياضي",
        category_coffee: "مقهى",
        category_barber: "حلاقة",
        category_food: "طعام",
        create_preview_using_logo_desc: "سيتم استخدام هذا الشعار لتصميمك.",
        create_preview_using_logo: "استخدام شعار الحملة",
        create_preview_scratch: "امسح",
        create_preview_win: "فوز!",
        create_preview_live: "معاينة مباشرة",
        create_social_lock: "ترقية للحذف",
        create_social_tiktok: "مطلوب تيك توك",
        create_social_google: "مطلوب جوجل",
        create_social_instagram: "مطلوب إنستغرام",
        create_bg_limits: "PNG, JPG (5 ميجابايت)",
        create_bg_preview: "معاينة الخلفية",
        create_bg_none: "بلا خلفية",
        create_bg_category: "اختر الفئة",
        create_bg_upload: "رفع خلفية مخصصة",
        create_bg_library: "المكتبة",
        create_custom_optional: "اختياري",
        create_custom_accent: "اللون المميز",
        create_custom_secondary: "اللون الثانوي",
        create_custom_primary: "اللون الأساسي",
        create_custom_logo_limits: "PNG, JPG حتى 2 ميجابايت",
        create_custom_logo_upload: "تحميل شعارك",
        create_custom_logo: "الشعار",
        create_preset_choose: "اختر إعدادًا مسبقًا",
        create_preset_empty_desc: "أنشئ واحدًا في صفحة الهوية البصرية أولاً، أو استخدم هوية بصرية مخصصة.",
        create_preset_empty_title: "لم يتم العثور على إعدادات مسبقة للهوية البصرية.",
        create_growth_business_only_toast: "بطاقة المسح متاحة في باقات Growth و Business.",
        create_growth_business_only: "متاح في باقات Growth و Business",
        create_toast_create_failed: "خطأ أثناء إنشاء الحملة: ",
        create_toast_launched: "تم إطلاق الحملة!",
        create_toast_prizes_min: "يرجى إضافة جائزتين على الأقل",
        create_toast_enter_name: "يرجى إدخال اسم الحملة",
        create_toast_bg_upload_failed: "فشل رفع الخلفية: ",
        create_toast_bg_invalid: "يرجى رفع ملف صورة صالح",
        create_toast_bg_limit: "يجب أن تكون صورة الخلفية أقل من 5 ميجابايت",
        create_toast_try_again_buffer: "يرجى إضافة خيار \\\"حاول مرة أخرى\\\" احتياطي",
        create_toast_prize_percentage: "يجب أن يكون لجميع الجوائز نسبة مئوية صالحة (0-100)",
        create_toast_prize_name: "يجب أن يكون لجميع الجوائز اسم",
        create_toast_upload_failed: "فشل رفع الشعار: ",
        create_toast_size_limit: "يجب أن يكون حجم الملف أقل من 2 ميجابايت",
        campaigns_form_no_credits: "لم تتبقى أي أرصدة.",
        campaigns_form_submit: "تقديم الطلب (رصيد واحد)",
        campaigns_form_notes_placeholder: "أي طلبات خاصة، ألوان، نصوص لتضمينها...",
        campaigns_form_notes: "ملاحظات إضافية (اختياري)",
        campaigns_form_domain_specify: "حدد نوع عملك...",
        campaigns_form_domain_placeholder: "اختر نوع عملك",
        campaigns_form_domain: "مجال العمل *",
        campaigns_form_logo_limits: "PNG، JPG، أو SVG. الحد الأقصى 5 ميجابايت.",
        campaigns_form_diff_logo: "استخدام شعار مختلف",
        campaigns_form_using_logo_desc: "سيتم استخدام هذا الشعار لتصميمك.",
        campaigns_form_using_logo: "استخدام شعار الحملة",
        campaigns_form_logo: "الشعار",
        campaigns_form_title: "طلب تصميم احترافي",
        campaigns_assets_flyer_no_credits: "لم يتبق رصيد. اتصل بالمسؤول للحصول على المزيد.",
        campaigns_assets_flyer_req_btn: "طلب تصميم (رصيد واحد)",
        campaigns_assets_flyer_submitting: "جاري التقديم...",
        campaigns_assets_flyer_success_desc: "سنرسل لك ملف PDF عبر البريد الإلكتروني خلال 24-48 ساعة.",
        campaigns_assets_flyer_success: "تم إرسال الطلب!",
        campaigns_assets_flyer_desc: "هل تحتاج إلى منشور إعلاني احترافي لحملتك؟ سنصمم لك ملف PDF جميلاً.",
        campaigns_assets_flyer_unlimited: "أرصدة غير محدودة",
        campaigns_assets_flyer_title: "تصميم منشور إعلاني احترافي",
        campaigns_assets_link_title: "رابط مباشر",
        campaigns_assets_qr_download: "تنزيل رمز QR",
        campaigns_assets_qr_title: "رمز QR",
        campaigns_assets_title: "أصول الحملة",
        campaigns_toast_autopause_failed: "فشل إيقاف الحملة مؤقتًا للتعديل",
        campaigns_pause_dialog_btn: "إيقاف مؤقت ومتابعة",
        campaigns_pause_dialog_cancel: "إلغاء",
        campaigns_pause_dialog_desc: "لا يمكنك تعديل حملة نشطة. هل ترغب في إيقافها مؤقتًا الآن لإجراء التغييرات؟ يمكنك استئنافها بمجرد الانتهاء.",
        campaigns_pause_dialog_title: "إيقاف الحملة مؤقتًا للتعديل",
        campaigns_delete_dialog_btn: "حذف الحملة",
        campaigns_delete_dialog_cancel: "إلغاء",
        campaigns_delete_dialog_desc: "سيؤدي هذا إلى حذف اللعبة وجميع العملاء المحتملين المرتبطين بها. لا يمكن التراجع عن هذا الإجراء.",
        campaigns_delete_dialog_title: "هل أنت متأكد؟",
        campaigns_edit_dialog_save: "حفظ التغييرات",
        campaigns_edit_dialog_cancel: "إلغاء",
        campaigns_edit_dialog_label: "اسم الحملة",
        campaigns_edit_dialog_desc: "أدخل اسمًا جديدًا لحملتك.",
        campaigns_edit_dialog_title: "تعديل اسم الحملة",
        campaigns_dropdown_delete: "حذف",
        campaigns_dropdown_resume: "استئناف الحملة",
        campaigns_dropdown_pause: "إيقاف الحملة مؤقتًا",
        campaigns_dropdown_edit: "تعديل الحملة",
        campaigns_dropdown_no_credits: "لا يوجد رصيد",
        campaigns_dropdown_req_design: "طلب تصميم",
        campaigns_dropdown_view_assets: "عرض الأصول",
        campaigns_credits_none: "لا توجد أرصدة متبقية",
        campaigns_credits_remaining: "طلب تصميم (متبقي {credits} أرصدة)",
        campaigns_credit_remaining: "طلب تصميم (متبقي رصيد {credits})",
        campaigns_credits_loading: "جاري التحميل...",
        campaigns_toast_req_failed: "فشل تقديم طلب التصميم: ",
        campaigns_toast_req_submitted: "تم تقديم طلب التصميم!",
        campaigns_toast_specify_domain: "يرجى تحديد مجال عملك.",
        campaigns_toast_select_domain: "يرجى اختيار مجال عملك.",
        campaigns_toast_qr_downloaded: "تم تنزيل رمز QR!",
        campaigns_toast_copied: "تم نسخ الرابط إلى الحافظة!",
        campaigns_toast_delete_failed: "فشل حذف الحملة",
        campaigns_toast_deleted: "تم حذف الحملة",
        campaigns_toast_rename_failed: "فشل إعادة تسمية الحملة",
        campaigns_toast_renamed: "تمت إعادة تسمية الحملة",
        campaigns_toast_status_failed: "فشل تحديث الحالة",
        campaigns_paused_word: "موقوفة مؤقتًا",
        campaigns_resumed: "مستأنفة",
        campaigns_toast_status_updated: "الحملة {status}",
        campaigns_status_badge_draft: "مسودة",
        campaigns_status_paused: "موقوفة مؤقتًا",
        campaigns_status_active: "نشطة",
        domain_other: "آخر",
        domain_real_estate: "العقارات",
        domain_fitness: "الرياضة واللياقة",
        domain_beauty: "التجميل والسبا",
        domain_retail: "التجزئة",
        domain_cafe: "مقهى",
        domain_restaurant: "مطعم",
        something_went_wrong: "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
        choose_plan_failed_request_trial: "فشل طلب الفترة التجريبية",
        choose_plan_trial_activated: "تم تفعيل الفترة التجريبية!",
        choose_plan_request_received: "تم استلام الطلب",
        campaigns_status_draft: "مسودة",
        campaign_analytics_edit: "تعديل الحملة",
        dashboard_loading_chart: "جاري تحميل المخطط...",
        dashboard_leads_views_ratio: "العملاء / المشاهدات",
        dashboard_lead_captured: "تم تسجيل عميل محتمل",
        leads_of: "من",
        leads_loading: "جاري التحميل",
        leads_load_more: "تحميل المزيد",
        settings_cancel: "إلغاء",
        settings_edit: "تعديل",
        settings_email_reverify: "يتطلب تغيير بريدك الإلكتروني إعادة التحقق.",
        settings_current_plan: "الباقة الحالية",
        settings_inactive: "غير نشط",
        settings_expires: "تنتهي الصلاحية في",
        settings_renews: "تتجدد في",
        settings_in_days: "خلال {days} أيام",
        settings_expired: "منتهي الصلاحية",
        settings_upgrade_plan: "ترقية الباقة",
        settings_manage_sub: "إدارة الاشتراك",
        settings_need_higher_limits: "هل تحتاج إلى حدود أعلى؟ اتصل بالدعم لترقية باقتك.",
        settings_delete_desc: "احذف حسابك وجميع البيانات المرتبطة به نهائيًا. لا يمكن التراجع عن هذا الإجراء.",
        settings_delete_dialog_title: "حذف الحساب",
        settings_delete_dialog_desc: "لا يمكن التراجع عن هذا الإجراء. سيؤدي هذا إلى حذف حسابك نهائيًا وإزالة بياناتك من خوادمنا.",
        settings_delete_type_confirm: "يرجى كتابة {deleteText} للتأكيد.",
        settings_delete_placeholder: "اكتب DELETE",
        settings_delete_btn_confirm: "حذف نهائي",
        settings_toast_invalid_email: "يرجى إدخال عنوان بريد إلكتروني صالح",
        settings_toast_verification_sent: "تم إرسال رابط التحقق إلى البريد الإلكتروني الجديد.",
        settings_toast_save_failed: "فشل حفظ الملف الشخصي",
        settings_toast_save_success: "تم حفظ الملف الشخصي بنجاح",
        settings_toast_fill_passwords: "يرجى ملء جميع حقول كلمات المرور.",
        settings_toast_pass_short: "يجب أن تكون كلمة المرور الجديدة مكونة من 6 أحرف على الأقل.",
        settings_toast_pass_mismatch: "كلمات المرور الجديدة غير متطابقة.",
        settings_toast_pass_success: "تم تحديث كلمة المرور بنجاح",
        settings_toast_pass_failed: "فشل تغيير كلمة المرور",
        settings_toast_delete_success: "تم حذف الحساب بنجاح.",
        settings_toast_delete_failed: "فشل حذف الحساب",
        branding_click_upload: "انقر لرفع الشعار",
        branding_upload_limits: "PNG، JPG حتى 2 ميجابايت",
        branding_optional: "اختياري",
        branding_toast_load_failed: "فشل تحميل الإعدادات المسبقة للهوية البصرية",
        branding_toast_size_limit: "يجب أن يكون حجم الملف أقل من 2 ميجابايت",
        branding_toast_upload_failed: "فشل رفع الشعار:",
        branding_toast_enter_name: "يرجى إدخال اسم الإعداد المسبق",
        branding_toast_primary_required: "اللون الأساسي مطلوب",
        branding_toast_create_failed: "فشل إنشاء الإعداد المسبق:",
        branding_toast_delete_failed: "فشل حذف الإعداد المسبق",
        branding_saving: "جاري الحفظ...",
        branding_uploading: "جاري الرفع...",
        branding_cancel: "إلغاء",
        auth_back_to_home: "العودة إلى الرئيسية",
        auth_welcome_back: "مرحبًا بعودتك",
        auth_sign_in_desc: "تسجيل الدخول للوصول إلى لوحة التحكم الخاصة بك",
        auth_email: "البريد الإلكتروني",
        auth_password: "كلمة المرور",
        auth_password_placeholder: "أدخل كلمة المرور الخاصة بك",
        auth_remember_me: "تذكرني",
        auth_signing_in: "جاري تسجيل الدخول...",
        auth_sign_in: "تسجيل الدخول",
        auth_or: "أو",
        auth_dont_have_account: "ليس لديك حساب؟ سجل الآن",
        auth_all_rights_reserved: "جميع الحقوق محفوظة.",
        auth_create_account_title: "إنشاء حسابك",
        auth_get_started: "ابدأ مع The Win Spot",
        auth_business_name: "اسم النشاط التجاري",
        auth_business_placeholder: "اسم شركتك",
        auth_confirm_password: "تأكيد كلمة المرور",
        auth_confirm_placeholder: "أعد كتابة كلمة المرور",
        auth_creating_account: "جاري إنشاء الحساب...",
        auth_create_account: "إنشاء الحساب",
        auth_already_have_account: "لديك حساب بالفعل؟ سجل دخول",
        auth_validation_mismatch: "كلمات المرور غير متطابقة.",
        auth_validation_short: "يجب أن تكون كلمة المرور مكونة من 6 أحرف على الأقل.",
        auth_placeholder_email: "you@example.com",
        auth_placeholder_min_chars: "6 أحرف كحد أدنى",
        ft_back: "رجوع",
        ft_return_home: "العودة إلى الرئيسية",
        prize_mgr_desc: "حدد نسبة الفوز لكل جائزة. خيار حاول مرة أخرى يملأ الباقي تلقائيًا.",
        prize_mgr_game_config: "إعدادات اللعبة",
        prize_mgr_wheel_slices: "أقسام العجلة",
        prize_mgr_slices: "أقسام",
        prize_mgr_prizes_label: "الجوائز",
        prize_mgr_prizes_count: "جوائز",
        prize_mgr_prize_number: "جائزة",
        prize_mgr_total_warning: "يجب أن يكون المجموع أقل من 100% ليبقى لخيار حاول مرة أخرى 1% على الأقل.",
        checkout_btn_loading: "جاري التحميل...",
        checkout_btn_config_error: "خطأ في إعداد الدفع. يرجى الاتصال بالدعم.",
        checkout_btn_error: "خطأ في الدفع:",
        play_campaign_paused: "الحملة موقوفة مؤقتًا",
        play_campaign_paused_desc: "هذه الحملة موقوفة مؤقتًا حاليًا. يرجى التحقق لاحقًا.",
        play_campaign_inactive: "الحملة غير نشطة",
        play_campaign_inactive_desc: "هذه الحملة غير نشطة مؤقتًا لأن الاشتراك قد انتهى أو موقوف مؤقتًا.",
        play_game_not_found: "لم يتم العثور على اللعبة",
        play_game_not_found_desc: "الحملة التي تبحث عنها غير موجودة أو انتهت.",
        play_error_title: "عذرًا! حدث خطأ ما",
        play_error_desc: "خطأ في صفحة اللعب:",
        play_error_retry: "حاول مرة أخرى",
        play_spin_to_win: "أدر العجلة للفوز بجوائز مذهلة!",
        play_scratch_to_win: "امسح البطاقة للكشف عن جائزتك!",
        play_spin_now: "أدر الآن",
        play_scratch_me: "امسح هنا",
        play_coming_soon: "ميزة بطاقات المسح قادمة قريبًا",
        play_loading: "جاري تحميل اللعبة...",
        play_win_code_ready: "رمز الفوز الخاص بك جاهز:",
        play_prev_code: "رمزك المطالب به سابقًا:",
        play_already_won: "فاز بالفعل",
        play_already_played: "لعب بالفعل",
        play_better_luck: "حظًا أفضل في المرة القادمة!",
        play_used_daily: "لقد استنفدت دورتك اليومية. حظًا أفضل في المرة القادمة!",
        play_didnt_win: "للأسف، لم تفز هذه المرة. شكرًا لك على اللعب!",
        play_mabrouk: "مبروك!",
        play_scratch_fail_cover: "فشل تحميل غطاء المسح.",
        play_scratch_shimmer: "جاري التحميل...",
        play_scratch_silver_foil: "امسح الغطاء الفضي للكشف عن جائزتك!",
        play_scratch_won_desc: "لقد فزت! طالب بجائزتك أدناه.",
        play_scratch_lose_desc: "حظًا أفضل في المرة القادمة!",
        play_sg_unlocked: "تم فتح القفل! 🎉",
        play_sg_title: "افتح فرصتك للفوز!",
        play_sg_ready: "استعد للعب...",
        play_sg_action_prefix: "أكمل الإجراءات أدناه للعب",
        play_sg_unlock_btn: "أكمل الإجراءات لفتح القفل",
        play_st_unlocked: "تم فتح المكافأة! 🎉",
        play_st_title: "افتح مكافأتك",
        play_st_desc: "أكمل المهام أدناه للمطالبة بجائزتك.",
        play_st_ready: "استعد للمطالبة بجائزتك!",
        play_st_unlock_btn: "أكمل الإجراءات لفتح المكافأة",
        play_sv_verifying: "جاري التحقق...",
        play_sv_opening: "جاري فتح {platformName}...",
        play_sv_waiting: "في انتظار {actionVerb} الخاص بك...",
        play_sv_verifying_platform: "جاري التحقق مع {platformName}...",
        play_sv_confirmed_google: "تم تأكيد زيارة خرائط جوجل!",
        play_sv_confirmed_follow: "تم تأكيد متابعة {platformName}!",
        play_sv_action_instagram: "تابعنا على إنستغرام",
        play_sv_action_tiktok: "تابعنا على تيك توك",
        play_sv_action_google: "قيمنا بـ 5 نجوم",
        play_sv_instagram: "إنستغرام",
        play_sv_tiktok: "تيك توك",
        play_sv_google: "خرائط جوجل",
        play_req_whatsapp: "رقم الواتساب للمطالبة بالجائزة",
        play_req_consent: "أوافق على تلقي التحديثات",
        play_req_phone_placeholder: "06xxxxxxxx أو +212xxxxxxxx",
        play_req_title: "أدخل بياناتك للعب",
        play_req_desc: "نحتاج إلى رقم الواتساب الخاص بك لإرسال جائزتك في حال فوزك!",
        play_req_invalid_phone: "أدخل رقم هاتف مغربي صالح (06/07/05)",
        play_req_submit_btn: "ابدأ اللعب",
        play_win_claim_btn: "طالب بجائزتي",
        play_win_toast_already_claimed: "لقد طالبت بالفعل بجائزة من هذه الحملة.",
        play_win_toast_failed: "فشل المطالبة بالجائزة. يرجى المحاولة مرة أخرى.",
        play_win_enter_phone: "أدخل رقم هاتفك للكشف عن رمز جائزتك!",
        play_btn_close: "إغلاق",
        play_btn_continue: "متابعة",
        play_so_close: "قريب جداً!",
        play_btn_spin_again: "أدر مجددًا",
        play_scratch_tap_reveal: "لا تستطيع المسح؟ اضغط للكشف الفوري",
        play_scratch_revealed: "تم الكشف عنها",
        play_congrats: "🎊 مبروك! 🎊",
        play_verified: "تم التحقق!",
        play_unlocking: "جاري فتح القفل...",
        play_success: "نجاح!",
        play_sv_action_google_maps: "قم بزيارتنا على خرائط جوجل",
        play_sv_action_review: "تقييم",
        play_sv_action_follow: "متابعة",
        play_win_try_again_desc: "لا تستسلم – حاول مرة أخرى للحصول على فرصة للفوز!",
        play_win_you_won: "لقد فزت بـ {prizeName}",
        play_win_screenshot_warning: "📣 هام: خذ لقطة شاشة أو انسخ هذا الرمز قبل الإغلاق! اعرضه على الموظفين للمطالبة بجائزتك.",
        play_win_saved_code_btn: "لقد قمت بحفظ الرمز الخاص بي",
        play_win_phone_placeholder: "612 34 56 78",
        play_win_invalid_phone: "أدخل رقم هاتف صالح",
        play_win_consent_label: "أوافق على الشروط والأحكام والرسائل الترويجية. يمكنني إلغاء الاشتراك في أي وقت.",
        play_win_claiming: "جاري المطالبة...",
        play_spin_center: "تدوير",
        play_you_won_lbl: "لقد فزت بـ:",
        play_back_to_home_btn: "العودة إلى الرئيسية",
        play_welcome_back_title: "مرحبًا بعودتك!",
        play_show_to_staff: "اعرض هذا الرمز على الموظفين للمطالبة بجائزتك.",
        checkout_choose_plan: "اختر باقتك",
        checkout_plan_starter: "الباقة الأساسية (Starter)",
        checkout_plan_standard: "الباقة القياسية (Standard)",
        checkout_plan_premium: "الباقة المميزة (Premium)",
        checkout_monthly: "شهري",
        checkout_yearly: "سنوي",
        checkout_save_17: "وفر 17%",
        checkout_select_payment: "اختر طريقة الدفع",
        checkout_secured_info: "جميع معلوماتك ستكون مؤمنة ومحمية",
        checkout_method_card: "بطاقة ائتمان / دفع مباشر",
        checkout_method_cih: "بنك CIH (تحويل بنكي)",
        checkout_method_attijari: "التجاري وفا بنك (تحويل بنكي)",
        checkout_method_agent: "الاتصال بوكيل (واتساب)",
        checkout_btn_confirm: "تأكيد ومتابعة",
        checkout_btn_back_methods: "العودة لطرق الدفع",
        checkout_steps_title: "إليك الخطوات التي يجب اتباعها:",
        checkout_step_open_app: "1- افتح تطبيق الهاتف لـ {bankName} على جهازك",
        checkout_step_add_beneficiary: "2- أضف هذا المستفيد:",
        checkout_acc_number: "رقم الحساب (نفس البنك)",
        checkout_copy: "نسخ",
        checkout_full_rib: "الـ RIB الكامل (بنوك أخرى)",
        checkout_beneficiary_name: "3- اسم المستفيد:",
        checkout_deposit_amount: "4- أدخل المبلغ المطلوب إيداعه:",
        checkout_motif_title: "5- في سبب التحويل (Motif) اكتب هذا الكود:",
        checkout_motif_warning: "اكتب هذا الكود بدقة لنتمكن من التحقق من تحويلك سريعاً.",
        checkout_btn_done: "تم",
        checkout_btn_back_instructions: "العودة للتعليمات",
        checkout_thank_you: "شكراً لك على الدفع",
        checkout_upload_receipt_desc: "لقد أكملت عملية الدفع، يرجى تحميل الإيصال لتفعيل الخدمة.",
        checkout_upload_receipt_title: "تحميل إيصال الدفع",
        checkout_upload_limits: "الصيغ المقبولة: JPG, PNG, GIF, PDF (الحد الأقصى 5 ميغابايت)",
        checkout_uploading: "جاري التحميل...",
        checkout_btn_submit_receipt: "إرسال الإيصال",
        checkout_success_title: "تم إرسال الإيصال!",
        checkout_success_desc: "شكراً لك! لقد استلمنا إيصالك وسيقوم فريقنا بالتحقق من التحويل البنكي قريباً. سيتم تفعيل حسابك فور الموافقة.",
        checkout_order_ref: "مرجع الطلب:",
        checkout_payment_method: "طريقة الدفع:",
        checkout_amount: "المبلغ:",
        checkout_btn_dashboard: "الذهاب إلى لوحة التحكم",
        checkout_toast_billing_err: "خطأ في إعداد الفوترة.",
        checkout_toast_link_failed: "فشل في إنشاء رابط الدفع.",
        checkout_toast_size_limit: "حجم الملف يتجاوز الحد الأقصى 5 ميغابايت.",
        checkout_toast_select_receipt: "يرجى اختيار ملف الإيصال لتحميله.",
        checkout_toast_upload_success: "تم تحميل الإيصال بنجاح!",
        checkout_toast_copied_acc: "تم نسخ رقم الحساب بنجاح!",
        checkout_toast_copied_rib: "تم نسخ الـ RIB الكامل بنجاح!",
        checkout_toast_copied_ref: "تم نسخ كود المرجع بنجاح!",
        settings_scheduled_change: "تغيير الباقة المجدول",
        settings_scheduled_change_desc: "ستتم ترقية باقتك إلى {planName} في نهاية دورتك الحالية. إذا كنت بحاجة إليها فوراً (ASAP)، يرجى الاتصال بنا عبر واتساب لتفعيلها الآن.",
        settings_btn_activate_wa: "تفعيل فوراً عبر واتساب",
        settings_manage_sub_desc: "نظرًا لأنك دفعت عبر تحويل بنكي، فإن إدارة وإلغاء اشتراكك تتم يدويًا. يرجى الاتصال بنا عبر واتساب لإجراء أي تغييرات.",
        settings_btn_contact_wa: "الاتصال عبر واتساب",
        pricing_toast_bank_transfer_switch: "تم تحديث باقتك. نظراً لأنك دفعت عبر التحويل البنكي، يرجى الاتصال بالدعم إذا كنت بحاجة إلى استرداد جزء من المبلغ أو تسوية.",
        pricing_toast_scheduled_switch: "تم جدولة ترقية باقتك في التجديد القادم. إذا كنت بحاجة إليها فوراً، اتصل بالدعم لتفعيلها الآن!",
        settings_wa_change_msg: "مرحباً، أرغب في تفعيل تغيير باقتي إلى {planName} فوراً. هل يمكنكم المساعدة؟",
        settings_wa_manage_msg: "مرحباً، أرغب في إدارة اشتراكي (مدفوع عبر التحويل البنكي). هل يمكنكم المساعدة؟",
        checkout_wa_message: "مرحباً، أنا مهتم بباقة {planName} ({cycle}) بسعر {price} درهم. أرغب في الدفع عبر وكيل. هل يمكنكم المساعدة؟",

    }
};
