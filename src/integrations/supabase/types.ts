export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      adverse_actions: {
        Row: {
          agency_id: string
          created_at: string
          created_by: string | null
          final_adverse_sent_at: string | null
          id: string
          order_id: string | null
          pre_adverse_sent_at: string | null
          reason: string | null
          stage: Database["public"]["Enums"]["adverse_action_stage"]
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          created_by?: string | null
          final_adverse_sent_at?: string | null
          id?: string
          order_id?: string | null
          pre_adverse_sent_at?: string | null
          reason?: string | null
          stage: Database["public"]["Enums"]["adverse_action_stage"]
          worker_id: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          created_by?: string | null
          final_adverse_sent_at?: string | null
          id?: string
          order_id?: string | null
          pre_adverse_sent_at?: string | null
          reason?: string | null
          stage?: Database["public"]["Enums"]["adverse_action_stage"]
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "adverse_actions_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "adverse_actions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "screening_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "adverse_actions_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "adverse_actions_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "adverse_actions_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      agencies: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          branch_name: string | null
          city: string | null
          created_at: string
          email: string | null
          id: string
          is_demo: boolean
          logo_url: string | null
          name: string
          phone: string | null
          state: string | null
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          subscription_cancel_at: string | null
          subscription_current_period_end: string | null
          subscription_plan: string | null
          subscription_status: string | null
          zip: string | null
        }
        ComputedFields: never
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          branch_name?: string | null
          city?: string | null
          created_at?: string
          email?: string | null
          id?: string
          is_demo?: boolean
          logo_url?: string | null
          name: string
          phone?: string | null
          state?: string | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_cancel_at?: string | null
          subscription_current_period_end?: string | null
          subscription_plan?: string | null
          subscription_status?: string | null
          zip?: string | null
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          branch_name?: string | null
          city?: string | null
          created_at?: string
          email?: string | null
          id?: string
          is_demo?: boolean
          logo_url?: string | null
          name?: string
          phone?: string | null
          state?: string | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_cancel_at?: string | null
          subscription_current_period_end?: string | null
          subscription_plan?: string | null
          subscription_status?: string | null
          zip?: string | null
        }
        Relationships: []
      }
      agency_members: {
        Row: {
          agency_id: string
          created_at: string
          id: string
          is_active: boolean
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          id?: string
          is_active?: boolean
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          id?: string
          is_active?: boolean
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agency_members_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      agency_settings: {
        Row: {
          agency_id: string
          created_at: string
          default_start_time: string | null
          default_template_id: string | null
          default_ticket_type: Database["public"]["Enums"]["ticket_type"]
          id: string
          reminder_hours: number
          signature_request_email_text: string | null
          updated_at: string
          worker_sees_client_name: boolean
          worker_sees_site_name: boolean
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          default_start_time?: string | null
          default_template_id?: string | null
          default_ticket_type?: Database["public"]["Enums"]["ticket_type"]
          id?: string
          reminder_hours?: number
          signature_request_email_text?: string | null
          updated_at?: string
          worker_sees_client_name?: boolean
          worker_sees_site_name?: boolean
        }
        Update: {
          agency_id?: string
          created_at?: string
          default_start_time?: string | null
          default_template_id?: string | null
          default_ticket_type?: Database["public"]["Enums"]["ticket_type"]
          id?: string
          reminder_hours?: number
          signature_request_email_text?: string | null
          updated_at?: string
          worker_sees_client_name?: boolean
          worker_sees_site_name?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "agency_settings_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: true
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agency_settings_default_template_id_fkey"
            columns: ["default_template_id"]
            isOneToOne: false
            referencedRelation: "ticket_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_runs: {
        Row: {
          actor_id: string | null
          agency_id: string
          created_at: string
          error: string | null
          id: string
          input_ref: string | null
          input_summary: string | null
          kind: string
          model: string | null
          output_summary: string | null
          status: string
          tokens_input: number | null
          tokens_output: number | null
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          agency_id: string
          created_at?: string
          error?: string | null
          id?: string
          input_ref?: string | null
          input_summary?: string | null
          kind: string
          model?: string | null
          output_summary?: string | null
          status?: string
          tokens_input?: number | null
          tokens_output?: number | null
        }
        Update: {
          actor_id?: string | null
          agency_id?: string
          created_at?: string
          error?: string | null
          id?: string
          input_ref?: string | null
          input_summary?: string | null
          kind?: string
          model?: string | null
          output_summary?: string | null
          status?: string
          tokens_input?: number | null
          tokens_output?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_runs_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      applications: {
        Row: {
          agency_id: string
          created_at: string
          id: string
          job_order_id: string
          source: string | null
          status: Database["public"]["Enums"]["application_status"]
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          id?: string
          job_order_id: string
          source?: string | null
          status?: Database["public"]["Enums"]["application_status"]
          updated_at?: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          id?: string
          job_order_id?: string
          source?: string | null
          status?: Database["public"]["Enums"]["application_status"]
          updated_at?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "applications_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_job_order_id_fkey"
            columns: ["job_order_id"]
            isOneToOne: false
            referencedRelation: "job_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "applications_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "applications_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      assignment_readiness: {
        Row: {
          agency_id: string
          breakdown: NonNullable<Json>
          client_id: string | null
          computed_at: string
          created_at: string
          id: string
          missing: NonNullable<Json>
          ready: boolean
          score: number
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          breakdown?: NonNullable<Json>
          client_id?: string | null
          computed_at?: string
          created_at?: string
          id?: string
          missing?: NonNullable<Json>
          ready?: boolean
          score?: number
          updated_at?: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          breakdown?: NonNullable<Json>
          client_id?: string | null
          computed_at?: string
          created_at?: string
          id?: string
          missing?: NonNullable<Json>
          ready?: boolean
          score?: number
          updated_at?: string
          worker_id?: string
        }
        Relationships: []
      }
      assignment_simulations: {
        Row: {
          agency_id: string
          attendance_score: number | null
          client_id: string | null
          created_at: string
          evidence: NonNullable<Json>
          id: string
          job_id: string | null
          performance_score: number | null
          reasoning: string | null
          retention_score: number | null
          safety_score: number | null
          satisfaction_score: number | null
          success_probability: number | null
          twin_id: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          attendance_score?: number | null
          client_id?: string | null
          created_at?: string
          evidence?: NonNullable<Json>
          id?: string
          job_id?: string | null
          performance_score?: number | null
          reasoning?: string | null
          retention_score?: number | null
          safety_score?: number | null
          satisfaction_score?: number | null
          success_probability?: number | null
          twin_id: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          attendance_score?: number | null
          client_id?: string | null
          created_at?: string
          evidence?: NonNullable<Json>
          id?: string
          job_id?: string | null
          performance_score?: number | null
          reasoning?: string | null
          retention_score?: number | null
          safety_score?: number | null
          satisfaction_score?: number | null
          success_probability?: number | null
          twin_id?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignment_simulations_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignment_simulations_twin_id_fkey"
            columns: ["twin_id"]
            isOneToOne: false
            referencedRelation: "worker_twins"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignment_simulations_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "assignment_simulations_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "assignment_simulations_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      assignments: {
        Row: {
          agency_id: string
          client_id: string | null
          contract_id: string | null
          created_at: string
          ends_on: string | null
          id: string
          placement_id: string | null
          site_id: string | null
          starts_on: string
          status: string
          ticket_id: string | null
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          client_id?: string | null
          contract_id?: string | null
          created_at?: string
          ends_on?: string | null
          id?: string
          placement_id?: string | null
          site_id?: string | null
          starts_on: string
          status?: string
          ticket_id?: string | null
          worker_id: string
        }
        Update: {
          agency_id?: string
          client_id?: string | null
          contract_id?: string | null
          created_at?: string
          ends_on?: string | null
          id?: string
          placement_id?: string | null
          site_id?: string | null
          starts_on?: string
          status?: string
          ticket_id?: string | null
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignments_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "tto_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_placement_id_fkey"
            columns: ["placement_id"]
            isOneToOne: false
            referencedRelation: "placements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "client_sites"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "assignments_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "assignments_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          actor_type: string
          created_at: string
          id: string
          new_values: Json | null
          old_values: Json | null
          ticket_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          actor_type: string
          created_at?: string
          id?: string
          new_values?: Json | null
          old_values?: Json | null
          ticket_id?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_type?: string
          created_at?: string
          id?: string
          new_values?: Json | null
          old_values?: Json | null
          ticket_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      automation_action_approvals: {
        Row: {
          action_payload: NonNullable<Json>
          action_type: string
          agency_id: string
          automation_id: string | null
          context: NonNullable<Json>
          created_at: string
          decided_at: string | null
          decided_by: string | null
          decision_reason: string | null
          event_id: string | null
          executed_at: string | null
          expires_at: string
          id: string
          required_roles: string[]
          result: Json | null
          status: string
        }
        ComputedFields: never
        Insert: {
          action_payload?: NonNullable<Json>
          action_type: string
          agency_id: string
          automation_id?: string | null
          context?: NonNullable<Json>
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_reason?: string | null
          event_id?: string | null
          executed_at?: string | null
          expires_at?: string
          id?: string
          required_roles: string[]
          result?: Json | null
          status?: string
        }
        Update: {
          action_payload?: NonNullable<Json>
          action_type?: string
          agency_id?: string
          automation_id?: string | null
          context?: NonNullable<Json>
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_reason?: string | null
          event_id?: string | null
          executed_at?: string | null
          expires_at?: string
          id?: string
          required_roles?: string[]
          result?: Json | null
          status?: string
        }
        Relationships: []
      }
      automation_agent_runs: {
        Row: {
          agency_id: string
          agent_id: string
          automation_id: string | null
          correlation_id: string | null
          created_at: string
          duration_ms: number | null
          error: string | null
          event_id: string | null
          id: string
          input: NonNullable<Json>
          output: Json | null
          status: string
          tokens_used: number | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          agent_id: string
          automation_id?: string | null
          correlation_id?: string | null
          created_at?: string
          duration_ms?: number | null
          error?: string | null
          event_id?: string | null
          id?: string
          input?: NonNullable<Json>
          output?: Json | null
          status?: string
          tokens_used?: number | null
        }
        Update: {
          agency_id?: string
          agent_id?: string
          automation_id?: string | null
          correlation_id?: string | null
          created_at?: string
          duration_ms?: number | null
          error?: string | null
          event_id?: string | null
          id?: string
          input?: NonNullable<Json>
          output?: Json | null
          status?: string
          tokens_used?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "automation_agent_runs_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "automation_agents"
            referencedColumns: ["id"]
          },
        ]
      }
      automation_agents: {
        Row: {
          agency_id: string
          created_at: string
          created_by: string | null
          description: string | null
          enabled: boolean
          id: string
          memory: NonNullable<Json>
          model: string
          name: string
          role: string
          system_prompt: string
          tools: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          enabled?: boolean
          id?: string
          memory?: NonNullable<Json>
          model?: string
          name: string
          role: string
          system_prompt: string
          tools?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          enabled?: boolean
          id?: string
          memory?: NonNullable<Json>
          model?: string
          name?: string
          role?: string
          system_prompt?: string
          tools?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      automation_approval_audit: {
        Row: {
          action_type: string
          actor_roles: string[]
          actor_user_id: string | null
          agency_id: string
          approval_id: string
          created_at: string
          event: string
          id: string
          ip_address: string | null
          reason: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action_type: string
          actor_roles?: string[]
          actor_user_id?: string | null
          agency_id: string
          approval_id: string
          created_at?: string
          event: string
          id?: string
          ip_address?: string | null
          reason?: string | null
          user_agent?: string | null
        }
        Update: {
          action_type?: string
          actor_roles?: string[]
          actor_user_id?: string | null
          agency_id?: string
          approval_id?: string
          created_at?: string
          event?: string
          id?: string
          ip_address?: string | null
          reason?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      automation_dead_letter: {
        Row: {
          agency_id: string
          attempts: number
          automation_id: string | null
          created_at: string
          error: string | null
          event_id: string | null
          id: string
          payload: NonNullable<Json>
          resolved_at: string | null
          resolved_by: string | null
          source_id: string | null
          source_kind: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          attempts?: number
          automation_id?: string | null
          created_at?: string
          error?: string | null
          event_id?: string | null
          id?: string
          payload?: NonNullable<Json>
          resolved_at?: string | null
          resolved_by?: string | null
          source_id?: string | null
          source_kind: string
        }
        Update: {
          agency_id?: string
          attempts?: number
          automation_id?: string | null
          created_at?: string
          error?: string | null
          event_id?: string | null
          id?: string
          payload?: NonNullable<Json>
          resolved_at?: string | null
          resolved_by?: string | null
          source_id?: string | null
          source_kind?: string
        }
        Relationships: []
      }
      automation_events: {
        Row: {
          actor_id: string | null
          agency_id: string | null
          created_at: string
          entity_id: string | null
          entity_type: string | null
          event_type: string
          id: string
          payload: NonNullable<Json>
          processed_at: string | null
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          agency_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          event_type: string
          id?: string
          payload?: NonNullable<Json>
          processed_at?: string | null
        }
        Update: {
          actor_id?: string | null
          agency_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          event_type?: string
          id?: string
          payload?: NonNullable<Json>
          processed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "automation_events_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      automation_templates: {
        Row: {
          actions: NonNullable<Json>
          agency_id: string | null
          category: string
          conditions: NonNullable<Json>
          created_at: string
          created_by: string | null
          description: string | null
          icon: string | null
          id: string
          is_builtin: boolean
          name: string
          slug: string
          tags: string[]
          trigger_event: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actions?: NonNullable<Json>
          agency_id?: string | null
          category: string
          conditions?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          is_builtin?: boolean
          name: string
          slug: string
          tags?: string[]
          trigger_event: string
          updated_at?: string
        }
        Update: {
          actions?: NonNullable<Json>
          agency_id?: string | null
          category?: string
          conditions?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          is_builtin?: boolean
          name?: string
          slug?: string
          tags?: string[]
          trigger_event?: string
          updated_at?: string
        }
        Relationships: []
      }
      bill_profiles: {
        Row: {
          active: boolean
          agency_id: string
          client_id: string | null
          created_at: string
          dt_bill_multiplier: number
          flat_bill_rate: number | null
          id: string
          markup_percent: number
          name: string
          ot_bill_multiplier: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          agency_id: string
          client_id?: string | null
          created_at?: string
          dt_bill_multiplier?: number
          flat_bill_rate?: number | null
          id?: string
          markup_percent?: number
          name: string
          ot_bill_multiplier?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          agency_id?: string
          client_id?: string | null
          created_at?: string
          dt_bill_multiplier?: number
          flat_bill_rate?: number | null
          id?: string
          markup_percent?: number
          name?: string
          ot_bill_multiplier?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bill_profiles_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bill_profiles_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_decisions: {
        Row: {
          ai_followed: boolean
          ai_rationale: string | null
          ai_viewed: boolean
          application_id: string
          decided_at: string
          decided_by: string | null
          decision: Database["public"]["Enums"]["decision_type"]
          id: string
          notes: string | null
          reason_code: string | null
        }
        ComputedFields: never
        Insert: {
          ai_followed?: boolean
          ai_rationale?: string | null
          ai_viewed?: boolean
          application_id: string
          decided_at?: string
          decided_by?: string | null
          decision: Database["public"]["Enums"]["decision_type"]
          id?: string
          notes?: string | null
          reason_code?: string | null
        }
        Update: {
          ai_followed?: boolean
          ai_rationale?: string | null
          ai_viewed?: boolean
          application_id?: string
          decided_at?: string
          decided_by?: string | null
          decision?: Database["public"]["Enums"]["decision_type"]
          id?: string
          notes?: string | null
          reason_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "candidate_decisions_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_submissions: {
        Row: {
          application_id: string
          id: string
          notes: string | null
          submitted_at: string
          submitted_bill_rate: number | null
          submitted_by: string | null
          submitted_pay_rate: number | null
        }
        ComputedFields: never
        Insert: {
          application_id: string
          id?: string
          notes?: string | null
          submitted_at?: string
          submitted_bill_rate?: number | null
          submitted_by?: string | null
          submitted_pay_rate?: number | null
        }
        Update: {
          application_id?: string
          id?: string
          notes?: string | null
          submitted_at?: string
          submitted_bill_rate?: number | null
          submitted_by?: string | null
          submitted_pay_rate?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "candidate_submissions_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      career_recommendations: {
        Row: {
          actioned_at: string | null
          category: string
          created_at: string
          description: string | null
          dismissed_at: string | null
          id: string
          metadata: NonNullable<Json>
          passport_id: string
          priority: number
          source: string
          title: string
          updated_at: string
          woic_recommendation_id: string | null
        }
        ComputedFields: never
        Insert: {
          actioned_at?: string | null
          category: string
          created_at?: string
          description?: string | null
          dismissed_at?: string | null
          id?: string
          metadata?: NonNullable<Json>
          passport_id: string
          priority?: number
          source?: string
          title: string
          updated_at?: string
          woic_recommendation_id?: string | null
        }
        Update: {
          actioned_at?: string | null
          category?: string
          created_at?: string
          description?: string | null
          dismissed_at?: string | null
          id?: string
          metadata?: NonNullable<Json>
          passport_id?: string
          priority?: number
          source?: string
          title?: string
          updated_at?: string
          woic_recommendation_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "career_recommendations_passport_id_fkey"
            columns: ["passport_id"]
            isOneToOne: false
            referencedRelation: "workforce_passports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "career_recommendations_woic_recommendation_id_fkey"
            columns: ["woic_recommendation_id"]
            isOneToOne: false
            referencedRelation: "woic_recommendations"
            referencedColumns: ["id"]
          },
        ]
      }
      career_simulations: {
        Row: {
          agency_id: string
          confidence: number | null
          created_at: string
          estimated_salary: NonNullable<Json>
          id: string
          outcomes: NonNullable<Json>
          scenario: string
          skill_growth: NonNullable<Json>
          target_role: string | null
          timeline_months: number | null
          training_required: NonNullable<Json>
          twin_id: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          confidence?: number | null
          created_at?: string
          estimated_salary?: NonNullable<Json>
          id?: string
          outcomes?: NonNullable<Json>
          scenario: string
          skill_growth?: NonNullable<Json>
          target_role?: string | null
          timeline_months?: number | null
          training_required?: NonNullable<Json>
          twin_id: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          confidence?: number | null
          created_at?: string
          estimated_salary?: NonNullable<Json>
          id?: string
          outcomes?: NonNullable<Json>
          scenario?: string
          skill_growth?: NonNullable<Json>
          target_role?: string | null
          timeline_months?: number | null
          training_required?: NonNullable<Json>
          twin_id?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "career_simulations_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "career_simulations_twin_id_fkey"
            columns: ["twin_id"]
            isOneToOne: false
            referencedRelation: "worker_twins"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "career_simulations_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "career_simulations_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "career_simulations_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      cc_activities: {
        Row: {
          actor_kind: string
          actor_user_id: string | null
          agency_id: string
          client_id: string
          created_at: string
          id: string
          metadata: NonNullable<Json>
          object_id: string | null
          object_type: string | null
          verb: string
        }
        ComputedFields: never
        Insert: {
          actor_kind?: string
          actor_user_id?: string | null
          agency_id: string
          client_id: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          object_id?: string | null
          object_type?: string | null
          verb: string
        }
        Update: {
          actor_kind?: string
          actor_user_id?: string | null
          agency_id?: string
          client_id?: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          object_id?: string | null
          object_type?: string | null
          verb?: string
        }
        Relationships: [
          {
            foreignKeyName: "cc_activities_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cc_activities_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      cc_analytics_snapshots: {
        Row: {
          agency_id: string
          client_id: string
          created_at: string
          id: string
          metrics: NonNullable<Json>
          period_end: string
          period_start: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          client_id: string
          created_at?: string
          id?: string
          metrics?: NonNullable<Json>
          period_end: string
          period_start: string
        }
        Update: {
          agency_id?: string
          client_id?: string
          created_at?: string
          id?: string
          metrics?: NonNullable<Json>
          period_end?: string
          period_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "cc_analytics_snapshots_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cc_analytics_snapshots_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      cc_audit_logs: {
        Row: {
          action: string
          actor_user_id: string | null
          agency_id: string
          client_id: string
          created_at: string
          id: string
          ip: string | null
          payload: NonNullable<Json>
          target_id: string | null
          target_type: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_id?: string | null
          agency_id: string
          client_id: string
          created_at?: string
          id?: string
          ip?: string | null
          payload?: NonNullable<Json>
          target_id?: string | null
          target_type?: string | null
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_user_id?: string | null
          agency_id?: string
          client_id?: string
          created_at?: string
          id?: string
          ip?: string | null
          payload?: NonNullable<Json>
          target_id?: string | null
          target_type?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cc_audit_logs_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cc_audit_logs_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      cc_client_users: {
        Row: {
          agency_id: string
          client_id: string
          created_at: string
          custom_permissions: NonNullable<Json>
          id: string
          role: Database["public"]["Enums"]["cc_user_role"]
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          client_id: string
          created_at?: string
          custom_permissions?: NonNullable<Json>
          id?: string
          role?: Database["public"]["Enums"]["cc_user_role"]
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          agency_id?: string
          client_id?: string
          created_at?: string
          custom_permissions?: NonNullable<Json>
          id?: string
          role?: Database["public"]["Enums"]["cc_user_role"]
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cc_client_users_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cc_client_users_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      cc_documents: {
        Row: {
          agency_id: string
          category: Database["public"]["Enums"]["cc_doc_category"]
          client_id: string
          created_at: string
          id: string
          metadata: NonNullable<Json>
          name: string
          parent_id: string | null
          storage_path: string
          updated_at: string
          uploaded_by: string | null
          version: number
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          category?: Database["public"]["Enums"]["cc_doc_category"]
          client_id: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          name: string
          parent_id?: string | null
          storage_path: string
          updated_at?: string
          uploaded_by?: string | null
          version?: number
        }
        Update: {
          agency_id?: string
          category?: Database["public"]["Enums"]["cc_doc_category"]
          client_id?: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          name?: string
          parent_id?: string | null
          storage_path?: string
          updated_at?: string
          uploaded_by?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "cc_documents_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cc_documents_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cc_documents_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "cc_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      cc_messages: {
        Row: {
          agency_id: string
          attachments: NonNullable<Json>
          body: string
          client_id: string
          created_at: string
          id: string
          read_by: NonNullable<Json>
          sender_kind: string
          sender_user_id: string | null
          thread_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          attachments?: NonNullable<Json>
          body: string
          client_id: string
          created_at?: string
          id?: string
          read_by?: NonNullable<Json>
          sender_kind?: string
          sender_user_id?: string | null
          thread_id: string
        }
        Update: {
          agency_id?: string
          attachments?: NonNullable<Json>
          body?: string
          client_id?: string
          created_at?: string
          id?: string
          read_by?: NonNullable<Json>
          sender_kind?: string
          sender_user_id?: string | null
          thread_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cc_messages_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cc_messages_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cc_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "cc_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      cc_notifications: {
        Row: {
          agency_id: string
          body: string | null
          client_id: string
          created_at: string
          id: string
          kind: string
          link: string | null
          read_at: string | null
          severity: string
          title: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          body?: string | null
          client_id: string
          created_at?: string
          id?: string
          kind: string
          link?: string | null
          read_at?: string | null
          severity?: string
          title: string
          user_id?: string | null
        }
        Update: {
          agency_id?: string
          body?: string | null
          client_id?: string
          created_at?: string
          id?: string
          kind?: string
          link?: string | null
          read_at?: string | null
          severity?: string
          title?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cc_notifications_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cc_notifications_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      cc_permissions: {
        Row: {
          actions: string[]
          agency_id: string
          client_id: string
          created_at: string
          id: string
          module: string
          role: Database["public"]["Enums"]["cc_user_role"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actions?: string[]
          agency_id: string
          client_id: string
          created_at?: string
          id?: string
          module: string
          role: Database["public"]["Enums"]["cc_user_role"]
          updated_at?: string
        }
        Update: {
          actions?: string[]
          agency_id?: string
          client_id?: string
          created_at?: string
          id?: string
          module?: string
          role?: Database["public"]["Enums"]["cc_user_role"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cc_permissions_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cc_permissions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      cc_requests: {
        Row: {
          agency_id: string
          assignee_user_id: string | null
          body: string | null
          client_id: string
          created_at: string
          created_by: string | null
          id: string
          kind: Database["public"]["Enums"]["cc_request_kind"]
          metadata: NonNullable<Json>
          priority: string
          status: Database["public"]["Enums"]["cc_request_status"]
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          assignee_user_id?: string | null
          body?: string | null
          client_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["cc_request_kind"]
          metadata?: NonNullable<Json>
          priority?: string
          status?: Database["public"]["Enums"]["cc_request_status"]
          subject: string
          updated_at?: string
        }
        Update: {
          agency_id?: string
          assignee_user_id?: string | null
          body?: string | null
          client_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["cc_request_kind"]
          metadata?: NonNullable<Json>
          priority?: string
          status?: Database["public"]["Enums"]["cc_request_status"]
          subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cc_requests_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cc_requests_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      cc_settings: {
        Row: {
          agency_id: string
          branding: NonNullable<Json>
          client_id: string
          created_at: string
          id: string
          notification_prefs: NonNullable<Json>
          preferences: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          branding?: NonNullable<Json>
          client_id: string
          created_at?: string
          id?: string
          notification_prefs?: NonNullable<Json>
          preferences?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          agency_id?: string
          branding?: NonNullable<Json>
          client_id?: string
          created_at?: string
          id?: string
          notification_prefs?: NonNullable<Json>
          preferences?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cc_settings_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cc_settings_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: true
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      cc_threads: {
        Row: {
          agency_id: string
          client_id: string
          created_at: string
          created_by: string | null
          id: string
          kind: Database["public"]["Enums"]["cc_thread_kind"]
          last_message_at: string | null
          participants: NonNullable<Json>
          subject: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          client_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["cc_thread_kind"]
          last_message_at?: string | null
          participants?: NonNullable<Json>
          subject?: string | null
          updated_at?: string
        }
        Update: {
          agency_id?: string
          client_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["cc_thread_kind"]
          last_message_at?: string | null
          participants?: NonNullable<Json>
          subject?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cc_threads_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cc_threads_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      cc_workspaces: {
        Row: {
          agency_id: string
          client_id: string
          created_at: string
          id: string
          name: string
          settings: NonNullable<Json>
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          client_id: string
          created_at?: string
          id?: string
          name: string
          settings?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Update: {
          agency_id?: string
          client_id?: string
          created_at?: string
          id?: string
          name?: string
          settings?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cc_workspaces_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cc_workspaces_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: true
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_invites: {
        Row: {
          accepted_at: string | null
          agency_id: string
          client_id: string
          client_signer_id: string
          created_at: string
          created_by: string | null
          email: string
          expires_at: string
          id: string
          status: string
          token_hash: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          agency_id: string
          client_id: string
          client_signer_id: string
          created_at?: string
          created_by?: string | null
          email: string
          expires_at?: string
          id?: string
          status?: string
          token_hash?: string | null
        }
        Update: {
          accepted_at?: string | null
          agency_id?: string
          client_id?: string
          client_signer_id?: string
          created_at?: string
          created_by?: string | null
          email?: string
          expires_at?: string
          id?: string
          status?: string
          token_hash?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_invites_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_invites_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_invites_client_signer_id_fkey"
            columns: ["client_signer_id"]
            isOneToOne: false
            referencedRelation: "client_signers"
            referencedColumns: ["id"]
          },
        ]
      }
      client_requirements: {
        Row: {
          active: boolean
          agency_id: string
          background_required: boolean
          client_id: string
          created_at: string
          drug_screen_required: boolean
          forms: NonNullable<Json>
          id: string
          name: string
          policy_ids: string[]
          required_certifications: string[]
          required_licenses: string[]
          screening_package_id: string | null
          training_course_ids: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          agency_id: string
          background_required?: boolean
          client_id: string
          created_at?: string
          drug_screen_required?: boolean
          forms?: NonNullable<Json>
          id?: string
          name: string
          policy_ids?: string[]
          required_certifications?: string[]
          required_licenses?: string[]
          screening_package_id?: string | null
          training_course_ids?: string[]
          updated_at?: string
        }
        Update: {
          active?: boolean
          agency_id?: string
          background_required?: boolean
          client_id?: string
          created_at?: string
          drug_screen_required?: boolean
          forms?: NonNullable<Json>
          id?: string
          name?: string
          policy_ids?: string[]
          required_certifications?: string[]
          required_licenses?: string[]
          screening_package_id?: string | null
          training_course_ids?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      client_signers: {
        Row: {
          client_id: string
          created_at: string
          email: string | null
          first_name: string
          id: string
          initials: string | null
          is_active: boolean
          last_name: string
          phone: string | null
          site_id: string | null
          title: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          email?: string | null
          first_name: string
          id?: string
          initials?: string | null
          is_active?: boolean
          last_name: string
          phone?: string | null
          site_id?: string | null
          title?: string | null
          user_id?: string | null
        }
        Update: {
          client_id?: string
          created_at?: string
          email?: string | null
          first_name?: string
          id?: string
          initials?: string | null
          is_active?: boolean
          last_name?: string
          phone?: string | null
          site_id?: string | null
          title?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_signers_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_signers_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "client_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      client_sites: {
        Row: {
          address_line1: string
          address_line2: string | null
          city: string | null
          client_id: string
          created_at: string
          id: string
          is_active: boolean
          report_to_name: string | null
          report_to_phone: string | null
          site_code: string | null
          site_name: string | null
          state: string | null
          zip: string | null
        }
        ComputedFields: never
        Insert: {
          address_line1: string
          address_line2?: string | null
          city?: string | null
          client_id: string
          created_at?: string
          id?: string
          is_active?: boolean
          report_to_name?: string | null
          report_to_phone?: string | null
          site_code?: string | null
          site_name?: string | null
          state?: string | null
          zip?: string | null
        }
        Update: {
          address_line1?: string
          address_line2?: string | null
          city?: string | null
          client_id?: string
          created_at?: string
          id?: string
          is_active?: boolean
          report_to_name?: string | null
          report_to_phone?: string | null
          site_code?: string | null
          site_name?: string | null
          state?: string | null
          zip?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_sites_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          agency_id: string
          billing_email: string | null
          billing_name: string | null
          billing_phone: string | null
          company_name: string
          created_at: string
          id: string
          is_active: boolean
          notes: string | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          billing_email?: string | null
          billing_name?: string | null
          billing_phone?: string | null
          company_name: string
          created_at?: string
          id?: string
          is_active?: boolean
          notes?: string | null
        }
        Update: {
          agency_id?: string
          billing_email?: string | null
          billing_name?: string | null
          billing_phone?: string | null
          company_name?: string
          created_at?: string
          id?: string
          is_active?: boolean
          notes?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clients_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      credentials: {
        Row: {
          agency_id: string | null
          category: string | null
          created_at: string
          id: string
          is_global: boolean
          name: string
          requires_expiration: boolean
        }
        ComputedFields: never
        Insert: {
          agency_id?: string | null
          category?: string | null
          created_at?: string
          id?: string
          is_global?: boolean
          name: string
          requires_expiration?: boolean
        }
        Update: {
          agency_id?: string | null
          category?: string | null
          created_at?: string
          id?: string
          is_global?: boolean
          name?: string
          requires_expiration?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "credentials_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      document_signatures: {
        Row: {
          agency_id: string
          content_sha256: string
          id: string
          ip_address: string | null
          pdf_storage_path: string | null
          signature_image_url: string | null
          signed_at: string
          template_id: string
          typed_name: string
          user_agent: string | null
          version_id: string | null
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          content_sha256: string
          id?: string
          ip_address?: string | null
          pdf_storage_path?: string | null
          signature_image_url?: string | null
          signed_at?: string
          template_id: string
          typed_name: string
          user_agent?: string | null
          version_id?: string | null
          worker_id: string
        }
        Update: {
          agency_id?: string
          content_sha256?: string
          id?: string
          ip_address?: string | null
          pdf_storage_path?: string | null
          signature_image_url?: string | null
          signed_at?: string
          template_id?: string
          typed_name?: string
          user_agent?: string | null
          version_id?: string | null
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "document_signatures_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "document_signatures_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "document_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "document_signatures_version_id_fkey"
            columns: ["version_id"]
            isOneToOne: false
            referencedRelation: "document_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "document_signatures_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "document_signatures_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "document_signatures_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      document_templates: {
        Row: {
          agency_id: string
          body_markdown: string
          classification: string
          created_at: string
          description: string | null
          id: string
          name: string
          requires_signature: boolean
          status: Database["public"]["Enums"]["document_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          body_markdown?: string
          classification?: string
          created_at?: string
          description?: string | null
          id?: string
          name: string
          requires_signature?: boolean
          status?: Database["public"]["Enums"]["document_status"]
          updated_at?: string
        }
        Update: {
          agency_id?: string
          body_markdown?: string
          classification?: string
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          requires_signature?: boolean
          status?: Database["public"]["Enums"]["document_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "document_templates_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      document_versions: {
        Row: {
          body_markdown: string
          created_at: string
          effective_from: string
          id: string
          template_id: string
          version_number: number
        }
        ComputedFields: never
        Insert: {
          body_markdown?: string
          created_at?: string
          effective_from?: string
          id?: string
          template_id: string
          version_number?: number
        }
        Update: {
          body_markdown?: string
          created_at?: string
          effective_from?: string
          id?: string
          template_id?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "document_versions_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "document_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      download_logs: {
        Row: {
          downloaded_at: string
          downloaded_by_id: string | null
          downloaded_by_role: string
          id: string
          ip_address: string | null
          pdf_document_id: string | null
          ticket_id: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          downloaded_at?: string
          downloaded_by_id?: string | null
          downloaded_by_role: string
          id?: string
          ip_address?: string | null
          pdf_document_id?: string | null
          ticket_id: string
          user_agent?: string | null
        }
        Update: {
          downloaded_at?: string
          downloaded_by_id?: string | null
          downloaded_by_role?: string
          id?: string
          ip_address?: string | null
          pdf_document_id?: string | null
          ticket_id?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "download_logs_pdf_document_id_fkey"
            columns: ["pdf_document_id"]
            isOneToOne: false
            referencedRelation: "pdf_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "download_logs_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      eeo_demographics: {
        Row: {
          created_at: string
          date_of_birth: string | null
          disability_status: string | null
          ethnicity: string | null
          gender: string | null
          race: string | null
          submitted_at: string | null
          updated_at: string
          veteran_status: string | null
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_of_birth?: string | null
          disability_status?: string | null
          ethnicity?: string | null
          gender?: string | null
          race?: string | null
          submitted_at?: string | null
          updated_at?: string
          veteran_status?: string | null
          worker_id: string
        }
        Update: {
          created_at?: string
          date_of_birth?: string | null
          disability_status?: string | null
          ethnicity?: string | null
          gender?: string | null
          race?: string | null
          submitted_at?: string | null
          updated_at?: string
          veteran_status?: string | null
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "eeo_demographics_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: true
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "eeo_demographics_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: true
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "eeo_demographics_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: true
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      emergency_contacts: {
        Row: {
          created_at: string
          email: string | null
          id: string
          name: string
          phone: string
          relationship: string | null
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          name: string
          phone: string
          relationship?: string | null
          worker_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          phone?: string
          relationship?: string | null
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "emergency_contacts_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "emergency_contacts_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "emergency_contacts_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      employment_history: {
        Row: {
          created_at: string
          description: string | null
          employer: string
          ended_on: string | null
          id: string
          is_current: boolean
          location: string | null
          role: string | null
          started_on: string | null
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          employer: string
          ended_on?: string | null
          id?: string
          is_current?: boolean
          location?: string | null
          role?: string | null
          started_on?: string | null
          worker_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          employer?: string
          ended_on?: string | null
          id?: string
          is_current?: boolean
          location?: string | null
          role?: string | null
          started_on?: string | null
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "employment_history_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "employment_history_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "employment_history_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      event_replay_runs: {
        Row: {
          actor_id: string
          actor_roles: string[]
          agency_id: string
          confirmed: boolean
          created_at: string
          dry_run: boolean
          error: string | null
          event_ids: string[]
          id: string
          impact: NonNullable<Json>
          ip_address: string | null
          mode: string
          plan_hash: string | null
          replayed_event_ids: string[]
          selector: NonNullable<Json>
          status: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          actor_id: string
          actor_roles?: string[]
          agency_id: string
          confirmed?: boolean
          created_at?: string
          dry_run: boolean
          error?: string | null
          event_ids?: string[]
          id?: string
          impact?: NonNullable<Json>
          ip_address?: string | null
          mode: string
          plan_hash?: string | null
          replayed_event_ids?: string[]
          selector?: NonNullable<Json>
          status: string
          user_agent?: string | null
        }
        Update: {
          actor_id?: string
          actor_roles?: string[]
          agency_id?: string
          confirmed?: boolean
          created_at?: string
          dry_run?: boolean
          error?: string | null
          event_ids?: string[]
          id?: string
          impact?: NonNullable<Json>
          ip_address?: string | null
          mode?: string
          plan_hash?: string | null
          replayed_event_ids?: string[]
          selector?: NonNullable<Json>
          status?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      growth_plans: {
        Row: {
          agency_id: string
          assignment_recommendations: NonNullable<Json>
          created_at: string
          goals: NonNullable<Json>
          id: string
          mentor_recommendations: NonNullable<Json>
          project_recommendations: NonNullable<Json>
          status: string
          title: string
          training_recommendations: NonNullable<Json>
          twin_id: string
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          assignment_recommendations?: NonNullable<Json>
          created_at?: string
          goals?: NonNullable<Json>
          id?: string
          mentor_recommendations?: NonNullable<Json>
          project_recommendations?: NonNullable<Json>
          status?: string
          title: string
          training_recommendations?: NonNullable<Json>
          twin_id: string
          updated_at?: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          assignment_recommendations?: NonNullable<Json>
          created_at?: string
          goals?: NonNullable<Json>
          id?: string
          mentor_recommendations?: NonNullable<Json>
          project_recommendations?: NonNullable<Json>
          status?: string
          title?: string
          training_recommendations?: NonNullable<Json>
          twin_id?: string
          updated_at?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "growth_plans_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "growth_plans_twin_id_fkey"
            columns: ["twin_id"]
            isOneToOne: false
            referencedRelation: "worker_twins"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "growth_plans_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "growth_plans_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "growth_plans_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      identity_verifications: {
        Row: {
          created_at: string
          evidence_ref: string | null
          expires_at: string | null
          id: string
          metadata: NonNullable<Json>
          method: string
          passport_id: string
          status: string
          updated_at: string
          verified_at: string | null
          verifier: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evidence_ref?: string | null
          expires_at?: string | null
          id?: string
          metadata?: NonNullable<Json>
          method: string
          passport_id: string
          status?: string
          updated_at?: string
          verified_at?: string | null
          verifier?: string | null
        }
        Update: {
          created_at?: string
          evidence_ref?: string | null
          expires_at?: string | null
          id?: string
          metadata?: NonNullable<Json>
          method?: string
          passport_id?: string
          status?: string
          updated_at?: string
          verified_at?: string | null
          verifier?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "identity_verifications_passport_id_fkey"
            columns: ["passport_id"]
            isOneToOne: false
            referencedRelation: "workforce_passports"
            referencedColumns: ["id"]
          },
        ]
      }
      interviews: {
        Row: {
          application_id: string
          created_at: string
          duration_minutes: number | null
          id: string
          location: string | null
          mode: string | null
          notes: string | null
          outcome: string | null
          scheduled_at: string | null
        }
        ComputedFields: never
        Insert: {
          application_id: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          location?: string | null
          mode?: string | null
          notes?: string | null
          outcome?: string | null
          scheduled_at?: string | null
        }
        Update: {
          application_id?: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          location?: string | null
          mode?: string | null
          notes?: string | null
          outcome?: string | null
          scheduled_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "interviews_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      job_orders: {
        Row: {
          agency_id: string
          bill_rate: number | null
          client_id: string | null
          created_at: string
          created_by: string | null
          description: string | null
          ends_on: string | null
          id: string
          industry: string | null
          location: string | null
          pay_rate: number | null
          positions_filled: number
          positions_needed: number
          site_id: string | null
          starts_on: string | null
          status: Database["public"]["Enums"]["job_order_status"]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          bill_rate?: number | null
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          ends_on?: string | null
          id?: string
          industry?: string | null
          location?: string | null
          pay_rate?: number | null
          positions_filled?: number
          positions_needed?: number
          site_id?: string | null
          starts_on?: string | null
          status?: Database["public"]["Enums"]["job_order_status"]
          title: string
          updated_at?: string
        }
        Update: {
          agency_id?: string
          bill_rate?: number | null
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          ends_on?: string | null
          id?: string
          industry?: string | null
          location?: string | null
          pay_rate?: number | null
          positions_filled?: number
          positions_needed?: number
          site_id?: string | null
          starts_on?: string | null
          status?: Database["public"]["Enums"]["job_order_status"]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_orders_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_orders_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_orders_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "client_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      job_requirements: {
        Row: {
          created_at: string
          id: string
          is_required: boolean
          job_order_id: string
          kind: string
          label: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_required?: boolean
          job_order_id: string
          kind: string
          label: string
        }
        Update: {
          created_at?: string
          id?: string
          is_required?: boolean
          job_order_id?: string
          kind?: string
          label?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_requirements_job_order_id_fkey"
            columns: ["job_order_id"]
            isOneToOne: false
            referencedRelation: "job_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_graph_edges: {
        Row: {
          agency_id: string
          created_at: string
          from_node: string
          id: string
          metadata: NonNullable<Json>
          relationship: string
          to_node: string
          weight: number | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          from_node: string
          id?: string
          metadata?: NonNullable<Json>
          relationship: string
          to_node: string
          weight?: number | null
        }
        Update: {
          agency_id?: string
          created_at?: string
          from_node?: string
          id?: string
          metadata?: NonNullable<Json>
          relationship?: string
          to_node?: string
          weight?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_graph_edges_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "knowledge_graph_edges_from_node_fkey"
            columns: ["from_node"]
            isOneToOne: false
            referencedRelation: "knowledge_graph_nodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "knowledge_graph_edges_to_node_fkey"
            columns: ["to_node"]
            isOneToOne: false
            referencedRelation: "knowledge_graph_nodes"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_graph_nodes: {
        Row: {
          agency_id: string
          attributes: NonNullable<Json>
          created_at: string
          id: string
          label: string
          node_type: string
          ref_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          attributes?: NonNullable<Json>
          created_at?: string
          id?: string
          label: string
          node_type: string
          ref_id?: string | null
          updated_at?: string
        }
        Update: {
          agency_id?: string
          attributes?: NonNullable<Json>
          created_at?: string
          id?: string
          label?: string
          node_type?: string
          ref_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_graph_nodes_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      network_partnerships: {
        Row: {
          activated_at: string | null
          id: string
          notes: string | null
          partner_agency_id: string
          requested_at: string
          requesting_agency_id: string
          shared_job_orders: boolean
          shared_talent: boolean
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          id?: string
          notes?: string | null
          partner_agency_id: string
          requested_at?: string
          requesting_agency_id: string
          shared_job_orders?: boolean
          shared_talent?: boolean
          status?: string
          updated_at?: string
        }
        Update: {
          activated_at?: string | null
          id?: string
          notes?: string | null
          partner_agency_id?: string
          requested_at?: string
          requesting_agency_id?: string
          shared_job_orders?: boolean
          shared_talent?: boolean
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "network_partnerships_partner_agency_id_fkey"
            columns: ["partner_agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "network_partnerships_requesting_agency_id_fkey"
            columns: ["requesting_agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          agency_id: string
          created_at: string
          error_message: string | null
          id: string
          recipient_email: string | null
          recipient_id: string | null
          recipient_type: string
          sent_at: string | null
          status: string
          subject: string | null
          template_key: string
          ticket_id: string | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          error_message?: string | null
          id?: string
          recipient_email?: string | null
          recipient_id?: string | null
          recipient_type: string
          sent_at?: string | null
          status?: string
          subject?: string | null
          template_key: string
          ticket_id?: string | null
        }
        Update: {
          agency_id?: string
          created_at?: string
          error_message?: string | null
          id?: string
          recipient_email?: string | null
          recipient_id?: string | null
          recipient_type?: string
          sent_at?: string | null
          status?: string
          subject?: string | null
          template_key?: string
          ticket_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notifications_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      offers: {
        Row: {
          application_id: string
          bill_rate: number | null
          id: string
          notes: string | null
          offered_at: string
          pay_rate: number | null
          responded_at: string | null
          start_date: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          application_id: string
          bill_rate?: number | null
          id?: string
          notes?: string | null
          offered_at?: string
          pay_rate?: number | null
          responded_at?: string | null
          start_date?: string | null
          status?: string
        }
        Update: {
          application_id?: string
          bill_rate?: number | null
          id?: string
          notes?: string | null
          offered_at?: string
          pay_rate?: number | null
          responded_at?: string | null
          start_date?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "offers_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_ai_events: {
        Row: {
          actor_id: string | null
          agency_id: string
          created_at: string
          event_type: string
          id: string
          payload: NonNullable<Json>
          session_id: string | null
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          agency_id: string
          created_at?: string
          event_type: string
          id?: string
          payload?: NonNullable<Json>
          session_id?: string | null
          worker_id?: string | null
        }
        Update: {
          actor_id?: string | null
          agency_id?: string
          created_at?: string
          event_type?: string
          id?: string
          payload?: NonNullable<Json>
          session_id?: string | null
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_ai_events_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "onboarding_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_checklists: {
        Row: {
          agency_id: string
          cleared_at: string | null
          created_at: string
          id: string
          notes: string | null
          stage: Database["public"]["Enums"]["onboarding_stage"]
          template_id: string | null
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          cleared_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          stage?: Database["public"]["Enums"]["onboarding_stage"]
          template_id?: string | null
          updated_at?: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          cleared_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          stage?: Database["public"]["Enums"]["onboarding_stage"]
          template_id?: string | null
          updated_at?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_checklists_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_checklists_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "onboarding_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_checklists_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: true
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "onboarding_checklists_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: true
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "onboarding_checklists_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: true
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_items: {
        Row: {
          category: string
          checklist_id: string
          completed: boolean
          completed_at: string | null
          completed_by: string | null
          created_at: string
          id: string
          label: string
          required: boolean
          requirement_id: string | null
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          category?: string
          checklist_id: string
          completed?: boolean
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          id?: string
          label: string
          required?: boolean
          requirement_id?: string | null
          sort_order?: number
        }
        Update: {
          category?: string
          checklist_id?: string
          completed?: boolean
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          id?: string
          label?: string
          required?: boolean
          requirement_id?: string | null
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_items_checklist_id_fkey"
            columns: ["checklist_id"]
            isOneToOne: false
            referencedRelation: "onboarding_checklists"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_items_requirement_id_fkey"
            columns: ["requirement_id"]
            isOneToOne: false
            referencedRelation: "onboarding_requirements"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_requirements: {
        Row: {
          category: string
          created_at: string
          description: string | null
          document_template_id: string | null
          id: string
          label: string
          required: boolean
          sort_order: number
          template_id: string
          training_course_id: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          description?: string | null
          document_template_id?: string | null
          id?: string
          label: string
          required?: boolean
          sort_order?: number
          template_id: string
          training_course_id?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          document_template_id?: string | null
          id?: string
          label?: string
          required?: boolean
          sort_order?: number
          template_id?: string
          training_course_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_requirements_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "onboarding_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_sessions: {
        Row: {
          agency_id: string
          checklist_id: string | null
          completed_at: string | null
          created_at: string
          current_step: string | null
          device_info: Json | null
          id: string
          last_activity_at: string
          progress_pct: number
          resume_token: string | null
          started_at: string
          status: string
          step_state: NonNullable<Json>
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          checklist_id?: string | null
          completed_at?: string | null
          created_at?: string
          current_step?: string | null
          device_info?: Json | null
          id?: string
          last_activity_at?: string
          progress_pct?: number
          resume_token?: string | null
          started_at?: string
          status?: string
          step_state?: NonNullable<Json>
          updated_at?: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          checklist_id?: string | null
          completed_at?: string | null
          created_at?: string
          current_step?: string | null
          device_info?: Json | null
          id?: string
          last_activity_at?: string
          progress_pct?: number
          resume_token?: string | null
          started_at?: string
          status?: string
          step_state?: NonNullable<Json>
          updated_at?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_sessions_checklist_id_fkey"
            columns: ["checklist_id"]
            isOneToOne: false
            referencedRelation: "onboarding_checklists"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_templates: {
        Row: {
          agency_id: string
          created_at: string
          description: string | null
          id: string
          is_default: boolean
          name: string
          scope: Database["public"]["Enums"]["onboarding_scope"]
          scope_ref_id: string | null
          stage_labels: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          description?: string | null
          id?: string
          is_default?: boolean
          name: string
          scope?: Database["public"]["Enums"]["onboarding_scope"]
          scope_ref_id?: string | null
          stage_labels?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          description?: string | null
          id?: string
          is_default?: boolean
          name?: string
          scope?: Database["public"]["Enums"]["onboarding_scope"]
          scope_ref_id?: string | null
          stage_labels?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_templates_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_locations: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          agency_id: string
          city: string | null
          country: string | null
          created_at: string
          id: string
          is_primary: boolean
          name: string
          postal_code: string | null
          state: string | null
        }
        ComputedFields: never
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          agency_id: string
          city?: string | null
          country?: string | null
          created_at?: string
          id?: string
          is_primary?: boolean
          name: string
          postal_code?: string | null
          state?: string | null
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          agency_id?: string
          city?: string | null
          country?: string | null
          created_at?: string
          id?: string
          is_primary?: boolean
          name?: string
          postal_code?: string | null
          state?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "organization_locations_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      passport_access_log: {
        Row: {
          action: string
          actor_id: string | null
          actor_type: string
          created_at: string
          id: string
          ip_address: unknown
          metadata: NonNullable<Json>
          passport_id: string
          resource: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          actor_type?: string
          created_at?: string
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          passport_id: string
          resource?: string | null
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_type?: string
          created_at?: string
          id?: string
          ip_address?: unknown
          metadata?: NonNullable<Json>
          passport_id?: string
          resource?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "passport_access_log_passport_id_fkey"
            columns: ["passport_id"]
            isOneToOne: false
            referencedRelation: "workforce_passports"
            referencedColumns: ["id"]
          },
        ]
      }
      passport_badges: {
        Row: {
          awarded_at: string
          awarded_by: string | null
          badge_key: string
          created_at: string
          description: string | null
          icon: string | null
          id: string
          metadata: NonNullable<Json>
          name: string
          passport_id: string
          tier: string | null
        }
        ComputedFields: never
        Insert: {
          awarded_at?: string
          awarded_by?: string | null
          badge_key: string
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          metadata?: NonNullable<Json>
          name: string
          passport_id: string
          tier?: string | null
        }
        Update: {
          awarded_at?: string
          awarded_by?: string | null
          badge_key?: string
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          metadata?: NonNullable<Json>
          name?: string
          passport_id?: string
          tier?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "passport_badges_passport_id_fkey"
            columns: ["passport_id"]
            isOneToOne: false
            referencedRelation: "workforce_passports"
            referencedColumns: ["id"]
          },
        ]
      }
      passport_compliance: {
        Row: {
          completed_at: string | null
          created_at: string
          document_id: string | null
          expires_at: string | null
          id: string
          label: string
          metadata: NonNullable<Json>
          notes: string | null
          passport_id: string
          requirement_type: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          document_id?: string | null
          expires_at?: string | null
          id?: string
          label: string
          metadata?: NonNullable<Json>
          notes?: string | null
          passport_id: string
          requirement_type: string
          status?: string
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          document_id?: string | null
          expires_at?: string | null
          id?: string
          label?: string
          metadata?: NonNullable<Json>
          notes?: string | null
          passport_id?: string
          requirement_type?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "passport_compliance_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "worker_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "passport_compliance_passport_id_fkey"
            columns: ["passport_id"]
            isOneToOne: false
            referencedRelation: "workforce_passports"
            referencedColumns: ["id"]
          },
        ]
      }
      passport_opportunities: {
        Row: {
          created_at: string
          description: string | null
          expires_at: string | null
          id: string
          kind: string
          metadata: NonNullable<Json>
          passport_id: string
          reasoning: string | null
          ref_id: string | null
          ref_table: string | null
          score: number
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          expires_at?: string | null
          id?: string
          kind: string
          metadata?: NonNullable<Json>
          passport_id: string
          reasoning?: string | null
          ref_id?: string | null
          ref_table?: string | null
          score?: number
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          expires_at?: string | null
          id?: string
          kind?: string
          metadata?: NonNullable<Json>
          passport_id?: string
          reasoning?: string | null
          ref_id?: string | null
          ref_table?: string | null
          score?: number
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "passport_opportunities_passport_id_fkey"
            columns: ["passport_id"]
            isOneToOne: false
            referencedRelation: "workforce_passports"
            referencedColumns: ["id"]
          },
        ]
      }
      passport_permissions: {
        Row: {
          approved_by: string | null
          created_at: string
          expires_at: string | null
          granted_at: string | null
          grantee_id: string | null
          grantee_type: string
          id: string
          note: string | null
          passport_id: string
          requested_by: string | null
          revoked_at: string | null
          scopes: string[]
          share_token_hash: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_by?: string | null
          created_at?: string
          expires_at?: string | null
          granted_at?: string | null
          grantee_id?: string | null
          grantee_type: string
          id?: string
          note?: string | null
          passport_id: string
          requested_by?: string | null
          revoked_at?: string | null
          scopes?: string[]
          share_token_hash?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          approved_by?: string | null
          created_at?: string
          expires_at?: string | null
          granted_at?: string | null
          grantee_id?: string | null
          grantee_type?: string
          id?: string
          note?: string | null
          passport_id?: string
          requested_by?: string | null
          revoked_at?: string | null
          scopes?: string[]
          share_token_hash?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "passport_permissions_passport_id_fkey"
            columns: ["passport_id"]
            isOneToOne: false
            referencedRelation: "workforce_passports"
            referencedColumns: ["id"]
          },
        ]
      }
      passport_portfolios: {
        Row: {
          created_at: string
          description: string | null
          external_url: string | null
          id: string
          is_public: boolean
          kind: string
          media_url: string | null
          metadata: NonNullable<Json>
          order_index: number
          passport_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          external_url?: string | null
          id?: string
          is_public?: boolean
          kind: string
          media_url?: string | null
          metadata?: NonNullable<Json>
          order_index?: number
          passport_id: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          external_url?: string | null
          id?: string
          is_public?: boolean
          kind?: string
          media_url?: string | null
          metadata?: NonNullable<Json>
          order_index?: number
          passport_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "passport_portfolios_passport_id_fkey"
            columns: ["passport_id"]
            isOneToOne: false
            referencedRelation: "workforce_passports"
            referencedColumns: ["id"]
          },
        ]
      }
      passport_reputation: {
        Row: {
          agency_id: string | null
          category: string
          created_at: string
          dispute_reason: string | null
          disputed: boolean
          id: string
          last_computed_at: string
          metadata: NonNullable<Json>
          passport_id: string
          sample_size: number
          score: number
          source: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id?: string | null
          category: string
          created_at?: string
          dispute_reason?: string | null
          disputed?: boolean
          id?: string
          last_computed_at?: string
          metadata?: NonNullable<Json>
          passport_id: string
          sample_size?: number
          score?: number
          source?: string | null
          updated_at?: string
        }
        Update: {
          agency_id?: string | null
          category?: string
          created_at?: string
          dispute_reason?: string | null
          disputed?: boolean
          id?: string
          last_computed_at?: string
          metadata?: NonNullable<Json>
          passport_id?: string
          sample_size?: number
          score?: number
          source?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "passport_reputation_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "passport_reputation_passport_id_fkey"
            columns: ["passport_id"]
            isOneToOne: false
            referencedRelation: "workforce_passports"
            referencedColumns: ["id"]
          },
        ]
      }
      passport_share_notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          kind: string
          link_id: string
          metadata: NonNullable<Json>
          passport_id: string
          read_at: string | null
          recipient_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          kind: string
          link_id: string
          metadata?: NonNullable<Json>
          passport_id: string
          read_at?: string | null
          recipient_id: string
          title: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          kind?: string
          link_id?: string
          metadata?: NonNullable<Json>
          passport_id?: string
          read_at?: string | null
          recipient_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "passport_share_notifications_link_id_fkey"
            columns: ["link_id"]
            isOneToOne: false
            referencedRelation: "passport_sharing"
            referencedColumns: ["id"]
          },
        ]
      }
      passport_sharing: {
        Row: {
          created_at: string
          created_by: string | null
          expires_at: string | null
          id: string
          label: string | null
          last_viewed_at: string | null
          last_viewed_ip: string | null
          last_viewed_user_agent: string | null
          max_uses: number
          one_time: boolean
          passport_id: string
          revoked_at: string | null
          revoked_by: string | null
          revoked_reason: string | null
          scopes: string[]
          token_hash: string
          updated_at: string
          used_count: number
          view_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          label?: string | null
          last_viewed_at?: string | null
          last_viewed_ip?: string | null
          last_viewed_user_agent?: string | null
          max_uses?: number
          one_time?: boolean
          passport_id: string
          revoked_at?: string | null
          revoked_by?: string | null
          revoked_reason?: string | null
          scopes?: string[]
          token_hash: string
          updated_at?: string
          used_count?: number
          view_count?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          label?: string | null
          last_viewed_at?: string | null
          last_viewed_ip?: string | null
          last_viewed_user_agent?: string | null
          max_uses?: number
          one_time?: boolean
          passport_id?: string
          revoked_at?: string | null
          revoked_by?: string | null
          revoked_reason?: string | null
          scopes?: string[]
          token_hash?: string
          updated_at?: string
          used_count?: number
          view_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "passport_sharing_passport_id_fkey"
            columns: ["passport_id"]
            isOneToOne: false
            referencedRelation: "workforce_passports"
            referencedColumns: ["id"]
          },
        ]
      }
      passport_timeline: {
        Row: {
          created_at: string
          description: string | null
          event_date: string
          event_type: string
          id: string
          metadata: NonNullable<Json>
          passport_id: string
          ref_id: string | null
          ref_table: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          event_date?: string
          event_type: string
          id?: string
          metadata?: NonNullable<Json>
          passport_id: string
          ref_id?: string | null
          ref_table?: string | null
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          event_date?: string
          event_type?: string
          id?: string
          metadata?: NonNullable<Json>
          passport_id?: string
          ref_id?: string | null
          ref_table?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "passport_timeline_passport_id_fkey"
            columns: ["passport_id"]
            isOneToOne: false
            referencedRelation: "workforce_passports"
            referencedColumns: ["id"]
          },
        ]
      }
      passport_verifications: {
        Row: {
          created_at: string
          evidence_url: string | null
          expires_at: string | null
          id: string
          metadata: NonNullable<Json>
          passport_id: string
          status: string
          updated_at: string
          verification_type: string
          verified_at: string | null
          verifier: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evidence_url?: string | null
          expires_at?: string | null
          id?: string
          metadata?: NonNullable<Json>
          passport_id: string
          status?: string
          updated_at?: string
          verification_type: string
          verified_at?: string | null
          verifier?: string | null
        }
        Update: {
          created_at?: string
          evidence_url?: string | null
          expires_at?: string | null
          id?: string
          metadata?: NonNullable<Json>
          passport_id?: string
          status?: string
          updated_at?: string
          verification_type?: string
          verified_at?: string | null
          verifier?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "passport_verifications_passport_id_fkey"
            columns: ["passport_id"]
            isOneToOne: false
            referencedRelation: "workforce_passports"
            referencedColumns: ["id"]
          },
        ]
      }
      pay_profiles: {
        Row: {
          active: boolean
          agency_id: string
          base_rate: number | null
          burden_percent: number
          created_at: string
          daily_ot_threshold: number | null
          differential_rules: NonNullable<Json>
          dt_multiplier: number
          id: string
          name: string
          ot_multiplier: number
          updated_at: string
          weekly_ot_threshold: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          agency_id: string
          base_rate?: number | null
          burden_percent?: number
          created_at?: string
          daily_ot_threshold?: number | null
          differential_rules?: NonNullable<Json>
          dt_multiplier?: number
          id?: string
          name: string
          ot_multiplier?: number
          updated_at?: string
          weekly_ot_threshold?: number
        }
        Update: {
          active?: boolean
          agency_id?: string
          base_rate?: number | null
          burden_percent?: number
          created_at?: string
          daily_ot_threshold?: number | null
          differential_rules?: NonNullable<Json>
          dt_multiplier?: number
          id?: string
          name?: string
          ot_multiplier?: number
          updated_at?: string
          weekly_ot_threshold?: number
        }
        Relationships: [
          {
            foreignKeyName: "pay_profiles_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      pb_audit_events: {
        Row: {
          action: string
          actor_id: string | null
          actor_roles: string[]
          agency_id: string | null
          created_at: string
          decision: string
          function_name: string
          id: string
          ip_address: string | null
          metadata: NonNullable<Json>
          reason: string | null
          subject_id: string | null
          subject_type: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          actor_roles?: string[]
          agency_id?: string | null
          created_at?: string
          decision: string
          function_name: string
          id?: string
          ip_address?: string | null
          metadata?: NonNullable<Json>
          reason?: string | null
          subject_id?: string | null
          subject_type?: string | null
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_roles?: string[]
          agency_id?: string | null
          created_at?: string
          decision?: string
          function_name?: string
          id?: string
          ip_address?: string | null
          metadata?: NonNullable<Json>
          reason?: string | null
          subject_id?: string | null
          subject_type?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      pb_client_bill_rates: {
        Row: {
          agency_id: string
          amount: number
          client_id: string
          created_at: string
          currency: string
          effective_from: string
          effective_to: string | null
          id: string
          markup_pct: number
          notes: string | null
          rate_type: string
          role_title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          amount?: number
          client_id: string
          created_at?: string
          currency?: string
          effective_from?: string
          effective_to?: string | null
          id?: string
          markup_pct?: number
          notes?: string | null
          rate_type: string
          role_title?: string | null
          updated_at?: string
        }
        Update: {
          agency_id?: string
          amount?: number
          client_id?: string
          created_at?: string
          currency?: string
          effective_from?: string
          effective_to?: string | null
          id?: string
          markup_pct?: number
          notes?: string | null
          rate_type?: string
          role_title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      pb_commission_records: {
        Row: {
          agency_id: string
          amount: number
          basis_amount: number
          created_at: string
          id: string
          invoice_id: string | null
          meta: NonNullable<Json>
          paid_at: string | null
          placement_id: string | null
          rate: number
          recruiter_id: string
          rule_id: string | null
          status: string
          updated_at: string
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          amount?: number
          basis_amount?: number
          created_at?: string
          id?: string
          invoice_id?: string | null
          meta?: NonNullable<Json>
          paid_at?: string | null
          placement_id?: string | null
          rate?: number
          recruiter_id: string
          rule_id?: string | null
          status?: string
          updated_at?: string
          worker_id?: string | null
        }
        Update: {
          agency_id?: string
          amount?: number
          basis_amount?: number
          created_at?: string
          id?: string
          invoice_id?: string | null
          meta?: NonNullable<Json>
          paid_at?: string | null
          placement_id?: string | null
          rate?: number
          recruiter_id?: string
          rule_id?: string | null
          status?: string
          updated_at?: string
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pb_commission_records_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "pb_invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pb_commission_records_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "pb_commission_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      pb_commission_rules: {
        Row: {
          active: boolean
          agency_id: string
          config: NonNullable<Json>
          created_at: string
          id: string
          name: string
          recruiter_id: string | null
          rule_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          agency_id: string
          config?: NonNullable<Json>
          created_at?: string
          id?: string
          name: string
          recruiter_id?: string | null
          rule_type: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          agency_id?: string
          config?: NonNullable<Json>
          created_at?: string
          id?: string
          name?: string
          recruiter_id?: string | null
          rule_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      pb_financial_forecasts: {
        Row: {
          agency_id: string
          created_at: string
          generated_at: string
          horizon_end: string
          horizon_start: string
          id: string
          metric: string
          updated_at: string
          value_json: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          generated_at?: string
          horizon_end: string
          horizon_start: string
          id?: string
          metric: string
          updated_at?: string
          value_json?: NonNullable<Json>
        }
        Update: {
          agency_id?: string
          created_at?: string
          generated_at?: string
          horizon_end?: string
          horizon_start?: string
          id?: string
          metric?: string
          updated_at?: string
          value_json?: NonNullable<Json>
        }
        Relationships: []
      }
      pb_invoice_items: {
        Row: {
          agency_id: string
          amount: number
          bill_rate: number
          created_at: string
          description: string
          expenses: number
          hours: number
          id: string
          invoice_id: string
          markup: number
          tax: number
          ticket_id: string | null
          travel: number
          updated_at: string
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          amount?: number
          bill_rate?: number
          created_at?: string
          description: string
          expenses?: number
          hours?: number
          id?: string
          invoice_id: string
          markup?: number
          tax?: number
          ticket_id?: string | null
          travel?: number
          updated_at?: string
          worker_id?: string | null
        }
        Update: {
          agency_id?: string
          amount?: number
          bill_rate?: number
          created_at?: string
          description?: string
          expenses?: number
          hours?: number
          id?: string
          invoice_id?: string
          markup?: number
          tax?: number
          ticket_id?: string | null
          travel?: number
          updated_at?: string
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pb_invoice_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "pb_invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      pb_invoice_payments: {
        Row: {
          agency_id: string
          amount: number
          created_at: string
          id: string
          invoice_id: string
          method: string
          provider_event_id: string | null
          received_at: string
          recorded_by: string | null
          reference: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          amount: number
          created_at?: string
          id?: string
          invoice_id: string
          method: string
          provider_event_id?: string | null
          received_at?: string
          recorded_by?: string | null
          reference?: string | null
          updated_at?: string
        }
        Update: {
          agency_id?: string
          amount?: number
          created_at?: string
          id?: string
          invoice_id?: string
          method?: string
          provider_event_id?: string | null
          received_at?: string
          recorded_by?: string | null
          reference?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pb_invoice_payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "pb_invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      pb_invoices: {
        Row: {
          agency_id: string
          client_id: string
          created_at: string
          created_by: string | null
          credits: number
          due_at: string | null
          id: string
          notes: string | null
          number: string
          paid_at: string | null
          period_end: string
          period_start: string
          sent_at: string | null
          source_batch_id: string | null
          status: string
          subtotal: number
          tax: number
          total: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          client_id: string
          created_at?: string
          created_by?: string | null
          credits?: number
          due_at?: string | null
          id?: string
          notes?: string | null
          number: string
          paid_at?: string | null
          period_end: string
          period_start: string
          sent_at?: string | null
          source_batch_id?: string | null
          status?: string
          subtotal?: number
          tax?: number
          total?: number
          updated_at?: string
        }
        Update: {
          agency_id?: string
          client_id?: string
          created_at?: string
          created_by?: string | null
          credits?: number
          due_at?: string | null
          id?: string
          notes?: string | null
          number?: string
          paid_at?: string | null
          period_end?: string
          period_start?: string
          sent_at?: string | null
          source_batch_id?: string | null
          status?: string
          subtotal?: number
          tax?: number
          total?: number
          updated_at?: string
        }
        Relationships: []
      }
      pb_margin_analysis: {
        Row: {
          agency_id: string
          computed_at: string
          cost: number
          created_at: string
          gross_margin: number
          id: string
          net_margin: number
          period_end: string
          period_start: string
          revenue: number
          scope: string
          scope_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          computed_at?: string
          cost?: number
          created_at?: string
          gross_margin?: number
          id?: string
          net_margin?: number
          period_end: string
          period_start: string
          revenue?: number
          scope: string
          scope_id?: string | null
          updated_at?: string
        }
        Update: {
          agency_id?: string
          computed_at?: string
          cost?: number
          created_at?: string
          gross_margin?: number
          id?: string
          net_margin?: number
          period_end?: string
          period_start?: string
          revenue?: number
          scope?: string
          scope_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      pb_payroll_exceptions: {
        Row: {
          agency_id: string
          category: string
          created_at: string
          id: string
          item_id: string | null
          message: string
          resolved_at: string | null
          resolved_by: string | null
          run_id: string
          severity: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          category: string
          created_at?: string
          id?: string
          item_id?: string | null
          message: string
          resolved_at?: string | null
          resolved_by?: string | null
          run_id: string
          severity?: string
          updated_at?: string
        }
        Update: {
          agency_id?: string
          category?: string
          created_at?: string
          id?: string
          item_id?: string | null
          message?: string
          resolved_at?: string | null
          resolved_by?: string | null
          run_id?: string
          severity?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pb_payroll_exceptions_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "pb_payroll_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pb_payroll_exceptions_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "pb_payroll_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      pb_payroll_items: {
        Row: {
          agency_id: string
          bonuses: number
          created_at: string
          deductions: number
          dt_hours: number
          expenses: number
          gross_pay: number
          holiday_hours: number
          id: string
          meta: NonNullable<Json>
          mileage: number
          net_pay: number
          ot_hours: number
          per_diem: number
          regular_hours: number
          run_id: string
          shift_diff: number
          taxes: number
          ticket_id: string | null
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          bonuses?: number
          created_at?: string
          deductions?: number
          dt_hours?: number
          expenses?: number
          gross_pay?: number
          holiday_hours?: number
          id?: string
          meta?: NonNullable<Json>
          mileage?: number
          net_pay?: number
          ot_hours?: number
          per_diem?: number
          regular_hours?: number
          run_id: string
          shift_diff?: number
          taxes?: number
          ticket_id?: string | null
          updated_at?: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          bonuses?: number
          created_at?: string
          deductions?: number
          dt_hours?: number
          expenses?: number
          gross_pay?: number
          holiday_hours?: number
          id?: string
          meta?: NonNullable<Json>
          mileage?: number
          net_pay?: number
          ot_hours?: number
          per_diem?: number
          regular_hours?: number
          run_id?: string
          shift_diff?: number
          taxes?: number
          ticket_id?: string | null
          updated_at?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pb_payroll_items_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "pb_payroll_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      pb_payroll_runs: {
        Row: {
          agency_id: string
          approved_at: string | null
          approved_by: string | null
          created_at: string
          created_by: string | null
          id: string
          name: string
          paid_at: string | null
          period_end: string
          period_start: string
          source_batch_id: string | null
          status: string
          totals: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          paid_at?: string | null
          period_end: string
          period_start: string
          source_batch_id?: string | null
          status?: string
          totals?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          agency_id?: string
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          paid_at?: string | null
          period_end?: string
          period_start?: string
          source_batch_id?: string | null
          status?: string
          totals?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      pb_worker_pay_rates: {
        Row: {
          agency_id: string
          amount: number
          created_at: string
          currency: string
          effective_from: string
          effective_to: string | null
          id: string
          notes: string | null
          rate_type: string
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          amount?: number
          created_at?: string
          currency?: string
          effective_from?: string
          effective_to?: string | null
          id?: string
          notes?: string | null
          rate_type: string
          updated_at?: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          amount?: number
          created_at?: string
          currency?: string
          effective_from?: string
          effective_to?: string | null
          id?: string
          notes?: string | null
          rate_type?: string
          updated_at?: string
          worker_id?: string
        }
        Relationships: []
      }
      pdf_documents: {
        Row: {
          file_name: string
          generated_at: string
          generated_by: string | null
          id: string
          pdf_type: Database["public"]["Enums"]["pdf_type"]
          storage_url: string
          ticket_id: string
          version_number: number
        }
        ComputedFields: never
        Insert: {
          file_name: string
          generated_at?: string
          generated_by?: string | null
          id?: string
          pdf_type: Database["public"]["Enums"]["pdf_type"]
          storage_url: string
          ticket_id: string
          version_number?: number
        }
        Update: {
          file_name?: string
          generated_at?: string
          generated_by?: string | null
          id?: string
          pdf_type?: Database["public"]["Enums"]["pdf_type"]
          storage_url?: string
          ticket_id?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "pdf_documents_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      perception_observation_pins: {
        Row: {
          agency_id: string
          created_at: string
          id: string
          observation_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          id?: string
          observation_id: string
          user_id?: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          id?: string
          observation_id?: string
          user_id?: string
        }
        Relationships: []
      }
      placements: {
        Row: {
          agency_id: string
          application_id: string
          bill_rate: number | null
          created_at: string
          ends_on: string | null
          id: string
          job_order_id: string
          pay_rate: number | null
          starts_on: string
          status: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          application_id: string
          bill_rate?: number | null
          created_at?: string
          ends_on?: string | null
          id?: string
          job_order_id: string
          pay_rate?: number | null
          starts_on: string
          status?: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          application_id?: string
          bill_rate?: number | null
          created_at?: string
          ends_on?: string | null
          id?: string
          job_order_id?: string
          pay_rate?: number | null
          starts_on?: string
          status?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "placements_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "placements_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "placements_job_order_id_fkey"
            columns: ["job_order_id"]
            isOneToOne: false
            referencedRelation: "job_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "placements_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "placements_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "placements_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string
          first_name: string
          id: string
          last_name: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          first_name?: string
          id: string
          last_name?: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          last_name?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      rate_limit_events: {
        Row: {
          attempt_count: number | null
          created_at: string
          endpoint: string
          id: string
          ip_address: string | null
          rate_key: string
          user_id: string | null
          user_role: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number | null
          created_at?: string
          endpoint: string
          id?: string
          ip_address?: string | null
          rate_key: string
          user_id?: string | null
          user_role?: string | null
        }
        Update: {
          attempt_count?: number | null
          created_at?: string
          endpoint?: string
          id?: string
          ip_address?: string | null
          rate_key?: string
          user_id?: string | null
          user_role?: string | null
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          count: number
          created_at: string
          key: string
          reset_at: string
        }
        ComputedFields: never
        Insert: {
          count?: number
          created_at?: string
          key: string
          reset_at: string
        }
        Update: {
          count?: number
          created_at?: string
          key?: string
          reset_at?: string
        }
        Relationships: []
      }
      recruit_candidate_scores: {
        Row: {
          agency_id: string
          created_at: string
          factors: NonNullable<Json>
          id: string
          last_computed_at: string
          performance_score: number | null
          reliability_score: number | null
          reputation_score: number | null
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          factors?: NonNullable<Json>
          id?: string
          last_computed_at?: string
          performance_score?: number | null
          reliability_score?: number | null
          reputation_score?: number | null
          updated_at?: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          factors?: NonNullable<Json>
          id?: string
          last_computed_at?: string
          performance_score?: number | null
          reliability_score?: number | null
          reputation_score?: number | null
          updated_at?: string
          worker_id?: string
        }
        Relationships: []
      }
      recruit_client_contacts: {
        Row: {
          agency_id: string
          client_id: string
          created_at: string
          email: string | null
          id: string
          is_primary: boolean
          name: string
          phone: string | null
          preferences: NonNullable<Json>
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          client_id: string
          created_at?: string
          email?: string | null
          id?: string
          is_primary?: boolean
          name: string
          phone?: string | null
          preferences?: NonNullable<Json>
          title?: string | null
          updated_at?: string
        }
        Update: {
          agency_id?: string
          client_id?: string
          created_at?: string
          email?: string | null
          id?: string
          is_primary?: boolean
          name?: string
          phone?: string | null
          preferences?: NonNullable<Json>
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      recruit_marketplace_interest: {
        Row: {
          created_at: string
          id: string
          note: string | null
          opportunity_id: string
          status: string
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          note?: string | null
          opportunity_id: string
          status?: string
          updated_at?: string
          worker_id: string
        }
        Update: {
          created_at?: string
          id?: string
          note?: string | null
          opportunity_id?: string
          status?: string
          updated_at?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "recruit_marketplace_interest_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "recruit_marketplace_opportunities"
            referencedColumns: ["id"]
          },
        ]
      }
      recruit_marketplace_opportunities: {
        Row: {
          agency_id: string
          created_at: string
          description: string | null
          expires_at: string | null
          id: string
          job_order_id: string | null
          kind: string
          payload: NonNullable<Json>
          published_at: string | null
          title: string
          updated_at: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          description?: string | null
          expires_at?: string | null
          id?: string
          job_order_id?: string | null
          kind: string
          payload?: NonNullable<Json>
          published_at?: string | null
          title: string
          updated_at?: string
          visibility?: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          description?: string | null
          expires_at?: string | null
          id?: string
          job_order_id?: string | null
          kind?: string
          payload?: NonNullable<Json>
          published_at?: string | null
          title?: string
          updated_at?: string
          visibility?: string
        }
        Relationships: []
      }
      recruit_pipeline_entries: {
        Row: {
          agency_id: string
          assignment_id: string | null
          created_at: string
          entered_at: string
          id: string
          job_order_id: string | null
          notes: string | null
          pipeline_id: string
          stage_id: string
          submission_id: string | null
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          assignment_id?: string | null
          created_at?: string
          entered_at?: string
          id?: string
          job_order_id?: string | null
          notes?: string | null
          pipeline_id: string
          stage_id: string
          submission_id?: string | null
          updated_at?: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          assignment_id?: string | null
          created_at?: string
          entered_at?: string
          id?: string
          job_order_id?: string | null
          notes?: string | null
          pipeline_id?: string
          stage_id?: string
          submission_id?: string | null
          updated_at?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "recruit_pipeline_entries_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "recruit_pipelines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recruit_pipeline_entries_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "recruit_pipeline_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      recruit_pipeline_stages: {
        Row: {
          created_at: string
          id: string
          key: string
          label: string
          pipeline_id: string
          position: number
          stage_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          key: string
          label: string
          pipeline_id: string
          position?: number
          stage_type?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          key?: string
          label?: string
          pipeline_id?: string
          position?: number
          stage_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recruit_pipeline_stages_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "recruit_pipelines"
            referencedColumns: ["id"]
          },
        ]
      }
      recruit_pipelines: {
        Row: {
          agency_id: string
          created_at: string
          id: string
          is_default: boolean
          job_order_id: string | null
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          id?: string
          is_default?: boolean
          job_order_id?: string | null
          name: string
          updated_at?: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          id?: string
          is_default?: boolean
          job_order_id?: string | null
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      recruit_recruiter_activity: {
        Row: {
          agency_id: string
          created_at: string
          id: string
          metadata: NonNullable<Json>
          recruiter_id: string
          subject_entity: string
          subject_id: string
          verb: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          recruiter_id: string
          subject_entity: string
          subject_id: string
          verb: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          recruiter_id?: string
          subject_entity?: string
          subject_id?: string
          verb?: string
        }
        Relationships: []
      }
      recruit_talent_preferences: {
        Row: {
          agency_id: string
          availability: NonNullable<Json>
          created_at: string
          id: string
          marketplace_opt_in: boolean
          max_travel_miles: number | null
          min_pay_rate: number | null
          preferred_locations: string[]
          preferred_roles: string[]
          remote_ok: boolean
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          availability?: NonNullable<Json>
          created_at?: string
          id?: string
          marketplace_opt_in?: boolean
          max_travel_miles?: number | null
          min_pay_rate?: number | null
          preferred_locations?: string[]
          preferred_roles?: string[]
          remote_ok?: boolean
          updated_at?: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          availability?: NonNullable<Json>
          created_at?: string
          id?: string
          marketplace_opt_in?: boolean
          max_travel_miles?: number | null
          min_pay_rate?: number | null
          preferred_locations?: string[]
          preferred_roles?: string[]
          remote_ok?: boolean
          updated_at?: string
          worker_id?: string
        }
        Relationships: []
      }
      resume_parse_runs: {
        Row: {
          applied_fields: NonNullable<Json>
          created_at: string
          created_by: string | null
          document_id: string | null
          error: string | null
          id: string
          provider: string
          status: string
          suggestions: NonNullable<Json>
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          applied_fields?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          document_id?: string | null
          error?: string | null
          id?: string
          provider?: string
          status?: string
          suggestions?: NonNullable<Json>
          updated_at?: string
          worker_id: string
        }
        Update: {
          applied_fields?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          document_id?: string | null
          error?: string | null
          id?: string
          provider?: string
          status?: string
          suggestions?: NonNullable<Json>
          updated_at?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "resume_parse_runs_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "worker_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "resume_parse_runs_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "resume_parse_runs_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "resume_parse_runs_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      role_permissions: {
        Row: {
          actions: string[]
          module: string
          role: Database["public"]["Enums"]["app_role"]
        }
        ComputedFields: never
        Insert: {
          actions?: string[]
          module: string
          role: Database["public"]["Enums"]["app_role"]
        }
        Update: {
          actions?: string[]
          module?: string
          role?: Database["public"]["Enums"]["app_role"]
        }
        Relationships: []
      }
      saved_reports: {
        Row: {
          agency_id: string
          created_at: string
          created_by: string | null
          id: string
          is_shared: boolean
          last_run_at: string | null
          module: string
          name: string
          query_spec: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_shared?: boolean
          last_run_at?: string | null
          module: string
          name: string
          query_spec?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_shared?: boolean
          last_run_at?: string | null
          module?: string
          name?: string
          query_spec?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_reports_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      screening_access_log: {
        Row: {
          action: string
          actor_roles: string[]
          actor_user_id: string | null
          agency_id: string | null
          context: string | null
          created_at: string
          document_version: number | null
          id: string
          ip_address: string | null
          order_id: string | null
          record_id: string
          record_type: string
          user_agent: string | null
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_roles?: string[]
          actor_user_id?: string | null
          agency_id?: string | null
          context?: string | null
          created_at?: string
          document_version?: number | null
          id?: string
          ip_address?: string | null
          order_id?: string | null
          record_id: string
          record_type: string
          user_agent?: string | null
          worker_id?: string | null
        }
        Update: {
          action?: string
          actor_roles?: string[]
          actor_user_id?: string | null
          agency_id?: string | null
          context?: string | null
          created_at?: string
          document_version?: number | null
          id?: string
          ip_address?: string | null
          order_id?: string | null
          record_id?: string
          record_type?: string
          user_agent?: string | null
          worker_id?: string | null
        }
        Relationships: []
      }
      screening_consents: {
        Row: {
          consent_text: string | null
          consent_type: string
          created_at: string
          document_url: string | null
          document_version: number
          id: string
          ip_address: unknown
          order_id: string | null
          signed_at: string | null
          user_agent: string | null
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          consent_text?: string | null
          consent_type: string
          created_at?: string
          document_url?: string | null
          document_version?: number
          id?: string
          ip_address?: unknown
          order_id?: string | null
          signed_at?: string | null
          user_agent?: string | null
          worker_id: string
        }
        Update: {
          consent_text?: string | null
          consent_type?: string
          created_at?: string
          document_url?: string | null
          document_version?: number
          id?: string
          ip_address?: unknown
          order_id?: string | null
          signed_at?: string | null
          user_agent?: string | null
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "screening_consents_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "screening_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "screening_consents_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "screening_consents_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "screening_consents_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      screening_orders: {
        Row: {
          agency_id: string
          application_id: string | null
          completed_at: string | null
          external_id: string | null
          id: string
          metadata: NonNullable<Json>
          ordered_at: string
          ordered_by: string | null
          package_id: string | null
          provider: string
          provider_id: string | null
          status: Database["public"]["Enums"]["screening_status"]
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          application_id?: string | null
          completed_at?: string | null
          external_id?: string | null
          id?: string
          metadata?: NonNullable<Json>
          ordered_at?: string
          ordered_by?: string | null
          package_id?: string | null
          provider?: string
          provider_id?: string | null
          status?: Database["public"]["Enums"]["screening_status"]
          worker_id: string
        }
        Update: {
          agency_id?: string
          application_id?: string | null
          completed_at?: string | null
          external_id?: string | null
          id?: string
          metadata?: NonNullable<Json>
          ordered_at?: string
          ordered_by?: string | null
          package_id?: string | null
          provider?: string
          provider_id?: string | null
          status?: Database["public"]["Enums"]["screening_status"]
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "screening_orders_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "screening_orders_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "screening_orders_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "screening_packages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "screening_orders_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "screening_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "screening_orders_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "screening_orders_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "screening_orders_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      screening_packages: {
        Row: {
          created_at: string
          external_key: string | null
          id: string
          includes: string[] | null
          name: string
          price_cents: number | null
          provider_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          external_key?: string | null
          id?: string
          includes?: string[] | null
          name: string
          price_cents?: number | null
          provider_id: string
        }
        Update: {
          created_at?: string
          external_key?: string | null
          id?: string
          includes?: string[] | null
          name?: string
          price_cents?: number | null
          provider_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "screening_packages_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "screening_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      screening_providers: {
        Row: {
          adapter_key: string
          agency_id: string
          config: NonNullable<Json>
          created_at: string
          id: string
          is_active: boolean
          name: string
        }
        ComputedFields: never
        Insert: {
          adapter_key?: string
          agency_id: string
          config?: NonNullable<Json>
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
        }
        Update: {
          adapter_key?: string
          agency_id?: string
          config?: NonNullable<Json>
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "screening_providers_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      screening_reports: {
        Row: {
          document_url: string | null
          document_version: number
          id: string
          order_id: string
          received_at: string
          result: string | null
          summary: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          document_url?: string | null
          document_version?: number
          id?: string
          order_id: string
          received_at?: string
          result?: string | null
          summary?: NonNullable<Json>
        }
        Update: {
          document_url?: string | null
          document_version?: number
          id?: string
          order_id?: string
          received_at?: string
          result?: string | null
          summary?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "screening_reports_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "screening_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      screening_webhook_events: {
        Row: {
          event_type: string | null
          external_id: string | null
          id: string
          payload: NonNullable<Json>
          processed_at: string | null
          provider: string
          received_at: string
          signature_valid: boolean | null
        }
        ComputedFields: never
        Insert: {
          event_type?: string | null
          external_id?: string | null
          id?: string
          payload: NonNullable<Json>
          processed_at?: string | null
          provider: string
          received_at?: string
          signature_valid?: boolean | null
        }
        Update: {
          event_type?: string | null
          external_id?: string | null
          id?: string
          payload?: NonNullable<Json>
          processed_at?: string | null
          provider?: string
          received_at?: string
          signature_valid?: boolean | null
        }
        Relationships: []
      }
      security_findings: {
        Row: {
          category: string | null
          description: string | null
          first_seen_at: string | null
          fixed_at: string | null
          internal_id: string
          last_seen_at: string | null
          level: string
          name: string
          scanner: string
          status: string
          subject: string | null
          synced_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          description?: string | null
          first_seen_at?: string | null
          fixed_at?: string | null
          internal_id: string
          last_seen_at?: string | null
          level: string
          name: string
          scanner: string
          status: string
          subject?: string | null
          synced_at?: string
        }
        Update: {
          category?: string | null
          description?: string | null
          first_seen_at?: string | null
          fixed_at?: string | null
          internal_id?: string
          last_seen_at?: string | null
          level?: string
          name?: string
          scanner?: string
          status?: string
          subject?: string | null
          synced_at?: string
        }
        Relationships: []
      }
      security_scan_runs: {
        Row: {
          completion_status: string | null
          finding_count: number
          scanned_at: string | null
          scanner: string
          synced_at: string
        }
        ComputedFields: never
        Insert: {
          completion_status?: string | null
          finding_count?: number
          scanned_at?: string | null
          scanner: string
          synced_at?: string
        }
        Update: {
          completion_status?: string | null
          finding_count?: number
          scanned_at?: string | null
          scanner?: string
          synced_at?: string
        }
        Relationships: []
      }
      shifts: {
        Row: {
          agency_id: string
          assignment_id: string | null
          client_id: string | null
          created_at: string
          end_time: string | null
          id: string
          shift_date: string
          site_id: string | null
          start_time: string | null
          status: string
          ticket_id: string | null
          worker_id: string | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          assignment_id?: string | null
          client_id?: string | null
          created_at?: string
          end_time?: string | null
          id?: string
          shift_date: string
          site_id?: string | null
          start_time?: string | null
          status?: string
          ticket_id?: string | null
          worker_id?: string | null
        }
        Update: {
          agency_id?: string
          assignment_id?: string | null
          client_id?: string | null
          created_at?: string
          end_time?: string | null
          id?: string
          shift_date?: string
          site_id?: string | null
          start_time?: string | null
          status?: string
          ticket_id?: string | null
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shifts_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shifts_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shifts_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shifts_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "client_sites"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shifts_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shifts_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "shifts_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "shifts_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      skills: {
        Row: {
          agency_id: string | null
          category: string | null
          created_at: string
          id: string
          is_global: boolean
          name: string
        }
        ComputedFields: never
        Insert: {
          agency_id?: string | null
          category?: string | null
          created_at?: string
          id?: string
          is_global?: boolean
          name: string
        }
        Update: {
          agency_id?: string | null
          category?: string | null
          created_at?: string
          id?: string
          is_global?: boolean
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "skills_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      stripe_events: {
        Row: {
          id: string
          payload: NonNullable<Json>
          processed_at: string | null
          received_at: string
          type: string
        }
        ComputedFields: never
        Insert: {
          id: string
          payload: NonNullable<Json>
          processed_at?: string | null
          received_at?: string
          type: string
        }
        Update: {
          id?: string
          payload?: NonNullable<Json>
          processed_at?: string | null
          received_at?: string
          type?: string
        }
        Relationships: []
      }
      template_field_mappings: {
        Row: {
          created_at: string
          field_key: string
          field_type: string
          font_family: string | null
          font_size: number | null
          height: number | null
          id: string
          is_required: boolean
          page_number: number
          template_id: string
          width: number | null
          x: number
          y: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          field_key: string
          field_type?: string
          font_family?: string | null
          font_size?: number | null
          height?: number | null
          id?: string
          is_required?: boolean
          page_number?: number
          template_id: string
          width?: number | null
          x?: number
          y?: number
        }
        Update: {
          created_at?: string
          field_key?: string
          field_type?: string
          font_family?: string | null
          font_size?: number | null
          height?: number | null
          id?: string
          is_required?: boolean
          page_number?: number
          template_id?: string
          width?: number | null
          x?: number
          y?: number
        }
        Relationships: [
          {
            foreignKeyName: "template_field_mappings_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "ticket_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_ai_reviews: {
        Row: {
          agency_id: string
          alternatives: NonNullable<Json>
          checks: NonNullable<Json>
          confidence: number
          created_at: string
          decided_at: string | null
          decision_id: string | null
          evidence: NonNullable<Json>
          final_decision: string | null
          followed: boolean | null
          id: string
          model: string | null
          reasoning_steps: NonNullable<Json>
          reasoning_trace_id: string | null
          recommendation: string
          requested_by: string | null
          risks: NonNullable<Json>
          suggested_rejection_reason: string | null
          summary: string
          ticket_id: string
          ticket_version: number
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          alternatives?: NonNullable<Json>
          checks?: NonNullable<Json>
          confidence?: number
          created_at?: string
          decided_at?: string | null
          decision_id?: string | null
          evidence?: NonNullable<Json>
          final_decision?: string | null
          followed?: boolean | null
          id?: string
          model?: string | null
          reasoning_steps?: NonNullable<Json>
          reasoning_trace_id?: string | null
          recommendation: string
          requested_by?: string | null
          risks?: NonNullable<Json>
          suggested_rejection_reason?: string | null
          summary?: string
          ticket_id: string
          ticket_version?: number
        }
        Update: {
          agency_id?: string
          alternatives?: NonNullable<Json>
          checks?: NonNullable<Json>
          confidence?: number
          created_at?: string
          decided_at?: string | null
          decision_id?: string | null
          evidence?: NonNullable<Json>
          final_decision?: string | null
          followed?: boolean | null
          id?: string
          model?: string | null
          reasoning_steps?: NonNullable<Json>
          reasoning_trace_id?: string | null
          recommendation?: string
          requested_by?: string | null
          risks?: NonNullable<Json>
          suggested_rejection_reason?: string | null
          summary?: string
          ticket_id?: string
          ticket_version?: number
        }
        Relationships: [
          {
            foreignKeyName: "ticket_ai_reviews_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_counters: {
        Row: {
          agency_id: string
          current_year: number
          last_number: number
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          current_year?: number
          last_number?: number
        }
        Update: {
          agency_id?: string
          current_year?: number
          last_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "ticket_counters_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_days: {
        Row: {
          client_approved: boolean
          created_at: string
          day_date: string
          day_name: string | null
          end_time: string | null
          id: string
          lunch_end: string | null
          lunch_start: string | null
          overtime_hours: number
          regular_hours: number
          start_time: string | null
          ticket_id: string
          total_hours: number
        }
        ComputedFields: never
        Insert: {
          client_approved?: boolean
          created_at?: string
          day_date: string
          day_name?: string | null
          end_time?: string | null
          id?: string
          lunch_end?: string | null
          lunch_start?: string | null
          overtime_hours?: number
          regular_hours?: number
          start_time?: string | null
          ticket_id: string
          total_hours?: number
        }
        Update: {
          client_approved?: boolean
          created_at?: string
          day_date?: string
          day_name?: string | null
          end_time?: string | null
          id?: string
          lunch_end?: string | null
          lunch_start?: string | null
          overtime_hours?: number
          regular_hours?: number
          start_time?: string | null
          ticket_id?: string
          total_hours?: number
        }
        Relationships: [
          {
            foreignKeyName: "ticket_days_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_signatures: {
        Row: {
          created_at: string
          id: string
          ip_address: string | null
          signature_image_url: string | null
          signed_at: string
          signer_email: string | null
          signer_initials: string | null
          signer_name: string
          signer_phone: string | null
          signer_title: string | null
          signer_type: Database["public"]["Enums"]["signer_type"]
          ticket_id: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ip_address?: string | null
          signature_image_url?: string | null
          signed_at?: string
          signer_email?: string | null
          signer_initials?: string | null
          signer_name: string
          signer_phone?: string | null
          signer_title?: string | null
          signer_type: Database["public"]["Enums"]["signer_type"]
          ticket_id: string
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          ip_address?: string | null
          signature_image_url?: string | null
          signed_at?: string
          signer_email?: string | null
          signer_initials?: string | null
          signer_name?: string
          signer_phone?: string | null
          signer_title?: string | null
          signer_type?: Database["public"]["Enums"]["signer_type"]
          ticket_id?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ticket_signatures_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_templates: {
        Row: {
          agency_id: string | null
          created_at: string
          css_markup: string | null
          html_markup: string | null
          id: string
          is_active: boolean
          is_default: boolean
          preview_image_url: string | null
          source_file_url: string | null
          template_name: string
          template_scope: Database["public"]["Enums"]["ticket_type"]
          template_type: string
        }
        ComputedFields: never
        Insert: {
          agency_id?: string | null
          created_at?: string
          css_markup?: string | null
          html_markup?: string | null
          id?: string
          is_active?: boolean
          is_default?: boolean
          preview_image_url?: string | null
          source_file_url?: string | null
          template_name: string
          template_scope?: Database["public"]["Enums"]["ticket_type"]
          template_type?: string
        }
        Update: {
          agency_id?: string | null
          created_at?: string
          css_markup?: string | null
          html_markup?: string | null
          id?: string
          is_active?: boolean
          is_default?: boolean
          preview_image_url?: string | null
          source_file_url?: string | null
          template_name?: string
          template_scope?: Database["public"]["Enums"]["ticket_type"]
          template_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_templates_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      tickets: {
        Row: {
          agency_id: string
          boots_required: boolean
          client_company_name_snapshot: string
          client_id: string
          client_initials: string | null
          created_at: string
          created_by: string | null
          equipment_provided: boolean
          equipment_required: string | null
          future_order_date: string | null
          future_order_same_workers: boolean
          future_order_time: string | null
          future_order_worker_count: number | null
          glasses_required: boolean
          gloves_required: boolean
          hard_hat_required: boolean
          id: string
          job_title: string | null
          lunch_required: boolean
          notes: string | null
          order_id: string | null
          rejected_at: string | null
          rejection_reason: string | null
          report_to_name_snapshot: string | null
          report_to_phone_snapshot: string | null
          sent_at: string | null
          signed_at: string | null
          site_address_snapshot: string | null
          site_code_snapshot: string | null
          site_id: string | null
          site_name_snapshot: string | null
          start_time: string | null
          status: Database["public"]["Enums"]["ticket_status"]
          supervisor_name: string | null
          supervisor_title: string | null
          ticket_number: string
          ticket_type: Database["public"]["Enums"]["ticket_type"]
          total_hours: number | null
          transportation_provided: boolean
          updated_at: string
          version_number: number
          vest_required: boolean
          viewed_at: string | null
          week_end_date: string | null
          week_start_date: string | null
          work_date: string | null
          worker_id: string
          worker_name_snapshot: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          boots_required?: boolean
          client_company_name_snapshot: string
          client_id: string
          client_initials?: string | null
          created_at?: string
          created_by?: string | null
          equipment_provided?: boolean
          equipment_required?: string | null
          future_order_date?: string | null
          future_order_same_workers?: boolean
          future_order_time?: string | null
          future_order_worker_count?: number | null
          glasses_required?: boolean
          gloves_required?: boolean
          hard_hat_required?: boolean
          id?: string
          job_title?: string | null
          lunch_required?: boolean
          notes?: string | null
          order_id?: string | null
          rejected_at?: string | null
          rejection_reason?: string | null
          report_to_name_snapshot?: string | null
          report_to_phone_snapshot?: string | null
          sent_at?: string | null
          signed_at?: string | null
          site_address_snapshot?: string | null
          site_code_snapshot?: string | null
          site_id?: string | null
          site_name_snapshot?: string | null
          start_time?: string | null
          status?: Database["public"]["Enums"]["ticket_status"]
          supervisor_name?: string | null
          supervisor_title?: string | null
          ticket_number: string
          ticket_type?: Database["public"]["Enums"]["ticket_type"]
          total_hours?: number | null
          transportation_provided?: boolean
          updated_at?: string
          version_number?: number
          vest_required?: boolean
          viewed_at?: string | null
          week_end_date?: string | null
          week_start_date?: string | null
          work_date?: string | null
          worker_id: string
          worker_name_snapshot: string
        }
        Update: {
          agency_id?: string
          boots_required?: boolean
          client_company_name_snapshot?: string
          client_id?: string
          client_initials?: string | null
          created_at?: string
          created_by?: string | null
          equipment_provided?: boolean
          equipment_required?: string | null
          future_order_date?: string | null
          future_order_same_workers?: boolean
          future_order_time?: string | null
          future_order_worker_count?: number | null
          glasses_required?: boolean
          gloves_required?: boolean
          hard_hat_required?: boolean
          id?: string
          job_title?: string | null
          lunch_required?: boolean
          notes?: string | null
          order_id?: string | null
          rejected_at?: string | null
          rejection_reason?: string | null
          report_to_name_snapshot?: string | null
          report_to_phone_snapshot?: string | null
          sent_at?: string | null
          signed_at?: string | null
          site_address_snapshot?: string | null
          site_code_snapshot?: string | null
          site_id?: string | null
          site_name_snapshot?: string | null
          start_time?: string | null
          status?: Database["public"]["Enums"]["ticket_status"]
          supervisor_name?: string | null
          supervisor_title?: string | null
          ticket_number?: string
          ticket_type?: Database["public"]["Enums"]["ticket_type"]
          total_hours?: number | null
          transportation_provided?: boolean
          updated_at?: string
          version_number?: number
          vest_required?: boolean
          viewed_at?: string | null
          week_end_date?: string | null
          week_start_date?: string | null
          work_date?: string | null
          worker_id?: string
          worker_name_snapshot?: string
        }
        Relationships: [
          {
            foreignKeyName: "tickets_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "client_sites"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "tickets_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "tickets_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      training_certificates: {
        Row: {
          agency_id: string
          certificate_number: string
          course_id: string
          enrollment_id: string
          expires_at: string | null
          id: string
          issued_at: string
          pdf_storage_path: string | null
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          certificate_number: string
          course_id: string
          enrollment_id: string
          expires_at?: string | null
          id?: string
          issued_at?: string
          pdf_storage_path?: string | null
          worker_id: string
        }
        Update: {
          agency_id?: string
          certificate_number?: string
          course_id?: string
          enrollment_id?: string
          expires_at?: string | null
          id?: string
          issued_at?: string
          pdf_storage_path?: string | null
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_certificates_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_certificates_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "training_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_certificates_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "training_enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_certificates_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "training_certificates_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "training_certificates_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      training_courses: {
        Row: {
          agency_id: string
          category: string | null
          created_at: string
          description: string | null
          duration_minutes: number
          id: string
          required: boolean
          status: Database["public"]["Enums"]["document_status"]
          thumbnail_url: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          category?: string | null
          created_at?: string
          description?: string | null
          duration_minutes?: number
          id?: string
          required?: boolean
          status?: Database["public"]["Enums"]["document_status"]
          thumbnail_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          agency_id?: string
          category?: string | null
          created_at?: string
          description?: string | null
          duration_minutes?: number
          id?: string
          required?: boolean
          status?: Database["public"]["Enums"]["document_status"]
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_courses_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      training_enrollments: {
        Row: {
          agency_id: string
          completed_at: string | null
          course_id: string
          created_at: string
          expires_at: string | null
          id: string
          progress_pct: number
          started_at: string | null
          status: Database["public"]["Enums"]["training_enrollment_status"]
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          completed_at?: string | null
          course_id: string
          created_at?: string
          expires_at?: string | null
          id?: string
          progress_pct?: number
          started_at?: string | null
          status?: Database["public"]["Enums"]["training_enrollment_status"]
          updated_at?: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          completed_at?: string | null
          course_id?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          progress_pct?: number
          started_at?: string | null
          status?: Database["public"]["Enums"]["training_enrollment_status"]
          updated_at?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_enrollments_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_enrollments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "training_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_enrollments_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "training_enrollments_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "training_enrollments_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      training_lessons: {
        Row: {
          body: string | null
          course_id: string
          created_at: string
          duration_seconds: number
          id: string
          lesson_type: Database["public"]["Enums"]["training_lesson_type"]
          media_url: string | null
          quiz_json: Json | null
          sort_order: number
          title: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          course_id: string
          created_at?: string
          duration_seconds?: number
          id?: string
          lesson_type?: Database["public"]["Enums"]["training_lesson_type"]
          media_url?: string | null
          quiz_json?: Json | null
          sort_order?: number
          title: string
        }
        Update: {
          body?: string | null
          course_id?: string
          created_at?: string
          duration_seconds?: number
          id?: string
          lesson_type?: Database["public"]["Enums"]["training_lesson_type"]
          media_url?: string | null
          quiz_json?: Json | null
          sort_order?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_lessons_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "training_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      training_progress: {
        Row: {
          completed: boolean
          enrollment_id: string
          id: string
          last_position_seconds: number
          lesson_id: string
          updated_at: string
          watched_seconds: number
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          enrollment_id: string
          id?: string
          last_position_seconds?: number
          lesson_id: string
          updated_at?: string
          watched_seconds?: number
        }
        Update: {
          completed?: boolean
          enrollment_id?: string
          id?: string
          last_position_seconds?: number
          lesson_id?: string
          updated_at?: string
          watched_seconds?: number
        }
        Relationships: [
          {
            foreignKeyName: "training_progress_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "training_enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "training_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      training_quiz_attempts: {
        Row: {
          answers_json: NonNullable<Json>
          created_at: string
          enrollment_id: string
          id: string
          lesson_id: string
          passed: boolean
          score_pct: number
        }
        ComputedFields: never
        Insert: {
          answers_json?: NonNullable<Json>
          created_at?: string
          enrollment_id: string
          id?: string
          lesson_id: string
          passed?: boolean
          score_pct?: number
        }
        Update: {
          answers_json?: NonNullable<Json>
          created_at?: string
          enrollment_id?: string
          id?: string
          lesson_id?: string
          passed?: boolean
          score_pct?: number
        }
        Relationships: [
          {
            foreignKeyName: "training_quiz_attempts_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "training_enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_quiz_attempts_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "training_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      tto_approval_links: {
        Row: {
          agency_id: string
          channel: string
          created_at: string
          created_by: string | null
          decision: string | null
          decision_ip: string | null
          decision_user_agent: string | null
          expires_at: string
          id: string
          recipient: string
          revoked_at: string | null
          signer_id: string | null
          time_ticket_id: string
          token_hash: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          channel: string
          created_at?: string
          created_by?: string | null
          decision?: string | null
          decision_ip?: string | null
          decision_user_agent?: string | null
          expires_at: string
          id?: string
          recipient: string
          revoked_at?: string | null
          signer_id?: string | null
          time_ticket_id: string
          token_hash: string
          used_at?: string | null
        }
        Update: {
          agency_id?: string
          channel?: string
          created_at?: string
          created_by?: string | null
          decision?: string | null
          decision_ip?: string | null
          decision_user_agent?: string | null
          expires_at?: string
          id?: string
          recipient?: string
          revoked_at?: string | null
          signer_id?: string | null
          time_ticket_id?: string
          token_hash?: string
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tto_approval_links_signer_id_fkey"
            columns: ["signer_id"]
            isOneToOne: false
            referencedRelation: "client_signers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tto_approval_links_time_ticket_id_fkey"
            columns: ["time_ticket_id"]
            isOneToOne: false
            referencedRelation: "tto_time_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tto_audit_events: {
        Row: {
          action: string
          actor_id: string | null
          actor_kind: string | null
          agency_id: string
          device: string | null
          id: string
          ip_address: string | null
          occurred_at: string
          original_value: Json | null
          reason: string | null
          time_ticket_id: string | null
          updated_value: Json | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          actor_kind?: string | null
          agency_id: string
          device?: string | null
          id?: string
          ip_address?: string | null
          occurred_at?: string
          original_value?: Json | null
          reason?: string | null
          time_ticket_id?: string | null
          updated_value?: Json | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_kind?: string | null
          agency_id?: string
          device?: string | null
          id?: string
          ip_address?: string | null
          occurred_at?: string
          original_value?: Json | null
          reason?: string | null
          time_ticket_id?: string | null
          updated_value?: Json | null
        }
        Relationships: []
      }
      tto_billable_hours: {
        Row: {
          agency_id: string
          amount: number | null
          bill_rate: number | null
          client_id: string | null
          created_at: string
          hours: number | null
          id: string
          line_kind: string
          metadata: Json | null
          time_ticket_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          amount?: number | null
          bill_rate?: number | null
          client_id?: string | null
          created_at?: string
          hours?: number | null
          id?: string
          line_kind: string
          metadata?: Json | null
          time_ticket_id: string
        }
        Update: {
          agency_id?: string
          amount?: number | null
          bill_rate?: number | null
          client_id?: string | null
          created_at?: string
          hours?: number | null
          id?: string
          line_kind?: string
          metadata?: Json | null
          time_ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tto_billable_hours_time_ticket_id_fkey"
            columns: ["time_ticket_id"]
            isOneToOne: false
            referencedRelation: "tto_time_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tto_billing_batches: {
        Row: {
          agency_id: string
          client_id: string | null
          created_at: string
          created_by: string | null
          exported_at: string | null
          exported_by: string | null
          file_path: string | null
          id: string
          name: string
          period_end: string
          period_start: string
          status: string
          ticket_ids: string[] | null
          totals: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          exported_at?: string | null
          exported_by?: string | null
          file_path?: string | null
          id?: string
          name: string
          period_end: string
          period_start: string
          status?: string
          ticket_ids?: string[] | null
          totals?: Json | null
          updated_at?: string
        }
        Update: {
          agency_id?: string
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          exported_at?: string | null
          exported_by?: string | null
          file_path?: string | null
          id?: string
          name?: string
          period_end?: string
          period_start?: string
          status?: string
          ticket_ids?: string[] | null
          totals?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      tto_break_entries: {
        Row: {
          agency_id: string
          break_end: string | null
          break_start: string
          created_at: string
          id: string
          minutes: number | null
          paid: boolean | null
          time_ticket_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          break_end?: string | null
          break_start: string
          created_at?: string
          id?: string
          minutes?: number | null
          paid?: boolean | null
          time_ticket_id: string
        }
        Update: {
          agency_id?: string
          break_end?: string | null
          break_start?: string
          created_at?: string
          id?: string
          minutes?: number | null
          paid?: boolean | null
          time_ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tto_break_entries_time_ticket_id_fkey"
            columns: ["time_ticket_id"]
            isOneToOne: false
            referencedRelation: "tto_time_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tto_contracts: {
        Row: {
          agency_id: string
          bill_rate: number | null
          client_id: string
          created_at: string
          created_by: string
          currency: string
          ends_on: string | null
          id: string
          pay_rate: number
          reference: string
          site_id: string | null
          starts_on: string
          supervisor_id: string
          work_details: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          bill_rate?: number | null
          client_id: string
          created_at?: string
          created_by: string
          currency?: string
          ends_on?: string | null
          id?: string
          pay_rate: number
          reference: string
          site_id?: string | null
          starts_on: string
          supervisor_id: string
          work_details: string
        }
        Update: {
          agency_id?: string
          bill_rate?: number | null
          client_id?: string
          created_at?: string
          created_by?: string
          currency?: string
          ends_on?: string | null
          id?: string
          pay_rate?: number
          reference?: string
          site_id?: string | null
          starts_on?: string
          supervisor_id?: string
          work_details?: string
        }
        Relationships: [
          {
            foreignKeyName: "tto_contracts_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tto_contracts_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tto_contracts_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "client_sites"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tto_contracts_supervisor_id_fkey"
            columns: ["supervisor_id"]
            isOneToOne: false
            referencedRelation: "client_signers"
            referencedColumns: ["id"]
          },
        ]
      }
      tto_expense_entries: {
        Row: {
          agency_id: string
          amount: number
          approved: boolean | null
          created_at: string
          id: string
          kind: string
          note: string | null
          quantity: number | null
          receipt_url: string | null
          time_ticket_id: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          amount?: number
          approved?: boolean | null
          created_at?: string
          id?: string
          kind: string
          note?: string | null
          quantity?: number | null
          receipt_url?: string | null
          time_ticket_id: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          amount?: number
          approved?: boolean | null
          created_at?: string
          id?: string
          kind?: string
          note?: string | null
          quantity?: number | null
          receipt_url?: string | null
          time_ticket_id?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tto_expense_entries_time_ticket_id_fkey"
            columns: ["time_ticket_id"]
            isOneToOne: false
            referencedRelation: "tto_time_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tto_gps_events: {
        Row: {
          accuracy_m: number | null
          agency_id: string
          id: string
          latitude: number
          longitude: number
          occurred_at: string
          time_ticket_id: string | null
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          accuracy_m?: number | null
          agency_id: string
          id?: string
          latitude: number
          longitude: number
          occurred_at?: string
          time_ticket_id?: string | null
          worker_id: string
        }
        Update: {
          accuracy_m?: number | null
          agency_id?: string
          id?: string
          latitude?: number
          longitude?: number
          occurred_at?: string
          time_ticket_id?: string | null
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tto_gps_events_time_ticket_id_fkey"
            columns: ["time_ticket_id"]
            isOneToOne: false
            referencedRelation: "tto_time_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tto_labor_costs: {
        Row: {
          agency_id: string
          amount: number | null
          created_at: string
          hours: number | null
          id: string
          line_kind: string
          metadata: Json | null
          rate: number | null
          time_ticket_id: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          amount?: number | null
          created_at?: string
          hours?: number | null
          id?: string
          line_kind: string
          metadata?: Json | null
          rate?: number | null
          time_ticket_id: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          amount?: number | null
          created_at?: string
          hours?: number | null
          id?: string
          line_kind?: string
          metadata?: Json | null
          rate?: number | null
          time_ticket_id?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tto_labor_costs_time_ticket_id_fkey"
            columns: ["time_ticket_id"]
            isOneToOne: false
            referencedRelation: "tto_time_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tto_payroll_batches: {
        Row: {
          agency_id: string
          created_at: string
          created_by: string | null
          deductions: NonNullable<Json>
          exported_at: string | null
          exported_by: string | null
          file_path: string | null
          id: string
          name: string
          pay_date: string | null
          payroll_snapshot: NonNullable<Json>
          period_end: string
          period_start: string
          period_type: string
          status: string
          ticket_ids: string[] | null
          totals: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          created_by?: string | null
          deductions?: NonNullable<Json>
          exported_at?: string | null
          exported_by?: string | null
          file_path?: string | null
          id?: string
          name: string
          pay_date?: string | null
          payroll_snapshot?: NonNullable<Json>
          period_end: string
          period_start: string
          period_type?: string
          status?: string
          ticket_ids?: string[] | null
          totals?: Json | null
          updated_at?: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          created_by?: string | null
          deductions?: NonNullable<Json>
          exported_at?: string | null
          exported_by?: string | null
          file_path?: string | null
          id?: string
          name?: string
          pay_date?: string | null
          payroll_snapshot?: NonNullable<Json>
          period_end?: string
          period_start?: string
          period_type?: string
          status?: string
          ticket_ids?: string[] | null
          totals?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      tto_shift_events: {
        Row: {
          agency_id: string
          created_at: string
          detail: Json | null
          event_type: string
          id: string
          occurred_at: string
          time_ticket_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          detail?: Json | null
          event_type: string
          id?: string
          occurred_at?: string
          time_ticket_id: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          detail?: Json | null
          event_type?: string
          id?: string
          occurred_at?: string
          time_ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tto_shift_events_time_ticket_id_fkey"
            columns: ["time_ticket_id"]
            isOneToOne: false
            referencedRelation: "tto_time_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tto_ticket_approvals: {
        Row: {
          agency_id: string
          approver_id: string | null
          approver_kind: string
          channel: string | null
          comment: string | null
          created_at: string
          decided_at: string
          decision: string
          id: string
          time_ticket_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          approver_id?: string | null
          approver_kind?: string
          channel?: string | null
          comment?: string | null
          created_at?: string
          decided_at?: string
          decision: string
          id?: string
          time_ticket_id: string
        }
        Update: {
          agency_id?: string
          approver_id?: string | null
          approver_kind?: string
          channel?: string | null
          comment?: string | null
          created_at?: string
          decided_at?: string
          decision?: string
          id?: string
          time_ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tto_ticket_approvals_time_ticket_id_fkey"
            columns: ["time_ticket_id"]
            isOneToOne: false
            referencedRelation: "tto_time_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tto_ticket_corrections: {
        Row: {
          agency_id: string
          created_at: string
          evidence: Json | null
          id: string
          proposed_changes: Json | null
          reason: string
          requested_by: string | null
          resolution_note: string | null
          resolved_at: string | null
          resolved_by: string | null
          status: string
          time_ticket_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          evidence?: Json | null
          id?: string
          proposed_changes?: Json | null
          reason: string
          requested_by?: string | null
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          time_ticket_id: string
          updated_at?: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          evidence?: Json | null
          id?: string
          proposed_changes?: Json | null
          reason?: string
          requested_by?: string | null
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          time_ticket_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tto_ticket_corrections_time_ticket_id_fkey"
            columns: ["time_ticket_id"]
            isOneToOne: false
            referencedRelation: "tto_time_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tto_ticket_evidence: {
        Row: {
          accuracy_m: number | null
          agency_id: string
          amount: number | null
          captured_at: string
          category: string | null
          created_at: string
          created_by: string
          id: string
          kind: string
          latitude: number | null
          longitude: number | null
          mileage_total: number | null
          miles: number | null
          note: string | null
          photo_path: string | null
          rate_per_mile: number | null
          status: string
          time_entry_id: string | null
          time_ticket_id: string
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          accuracy_m?: number | null
          agency_id: string
          amount?: number | null
          captured_at?: string
          category?: string | null
          created_at?: string
          created_by?: string
          id?: string
          kind: string
          latitude?: number | null
          longitude?: number | null
          mileage_total?: never
          miles?: number | null
          note?: string | null
          photo_path?: string | null
          rate_per_mile?: number | null
          status?: string
          time_entry_id?: string | null
          time_ticket_id: string
          updated_at?: string
          worker_id: string
        }
        Update: {
          accuracy_m?: number | null
          agency_id?: string
          amount?: number | null
          captured_at?: string
          category?: string | null
          created_at?: string
          created_by?: string
          id?: string
          kind?: string
          latitude?: number | null
          longitude?: number | null
          mileage_total?: never
          miles?: number | null
          note?: string | null
          photo_path?: string | null
          rate_per_mile?: number | null
          status?: string
          time_entry_id?: string | null
          time_ticket_id?: string
          updated_at?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tto_ticket_evidence_time_entry_id_fkey"
            columns: ["time_entry_id"]
            isOneToOne: false
            referencedRelation: "tto_time_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tto_ticket_evidence_time_ticket_id_fkey"
            columns: ["time_ticket_id"]
            isOneToOne: false
            referencedRelation: "tto_time_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tto_ticket_terms: {
        Row: {
          agency_id: string
          assignment_id: string
          bill_rate: number | null
          captured_at: string
          client_name: string
          contract_id: string
          contract_reference: string
          currency: string
          pay_rate: number
          supervisor_email: string
          supervisor_id: string
          time_ticket_id: string
          work_details: string
          worker_code: string | null
          worker_name: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          assignment_id: string
          bill_rate?: number | null
          captured_at?: string
          client_name: string
          contract_id: string
          contract_reference: string
          currency: string
          pay_rate: number
          supervisor_email: string
          supervisor_id: string
          time_ticket_id: string
          work_details: string
          worker_code?: string | null
          worker_name: string
        }
        Update: {
          agency_id?: string
          assignment_id?: string
          bill_rate?: number | null
          captured_at?: string
          client_name?: string
          contract_id?: string
          contract_reference?: string
          currency?: string
          pay_rate?: number
          supervisor_email?: string
          supervisor_id?: string
          time_ticket_id?: string
          work_details?: string
          worker_code?: string | null
          worker_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "tto_ticket_terms_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tto_ticket_terms_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tto_ticket_terms_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "tto_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tto_ticket_terms_supervisor_id_fkey"
            columns: ["supervisor_id"]
            isOneToOne: false
            referencedRelation: "client_signers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tto_ticket_terms_time_ticket_id_fkey"
            columns: ["time_ticket_id"]
            isOneToOne: true
            referencedRelation: "tto_time_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tto_time_entries: {
        Row: {
          accuracy_m: number | null
          agency_id: string
          created_at: string
          device_id: string | null
          id: string
          kind: Database["public"]["Enums"]["tto_punch_kind"]
          latitude: number | null
          longitude: number | null
          metadata: Json | null
          occurred_at: string
          source: Database["public"]["Enums"]["tto_punch_source"]
          time_ticket_id: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          accuracy_m?: number | null
          agency_id: string
          created_at?: string
          device_id?: string | null
          id?: string
          kind: Database["public"]["Enums"]["tto_punch_kind"]
          latitude?: number | null
          longitude?: number | null
          metadata?: Json | null
          occurred_at?: string
          source?: Database["public"]["Enums"]["tto_punch_source"]
          time_ticket_id: string
          worker_id: string
        }
        Update: {
          accuracy_m?: number | null
          agency_id?: string
          created_at?: string
          device_id?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["tto_punch_kind"]
          latitude?: number | null
          longitude?: number | null
          metadata?: Json | null
          occurred_at?: string
          source?: Database["public"]["Enums"]["tto_punch_source"]
          time_ticket_id?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tto_time_entries_time_ticket_id_fkey"
            columns: ["time_ticket_id"]
            isOneToOne: false
            referencedRelation: "tto_time_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tto_time_tickets: {
        Row: {
          actual_end: string | null
          actual_start: string | null
          agency_id: string
          anomalies: Json | null
          approved_at: string | null
          approved_by: string | null
          assignment_id: string | null
          break_minutes: number | null
          client_id: string | null
          created_at: string
          double_time_hours: number | null
          id: string
          mileage: number | null
          overtime_hours: number | null
          regular_hours: number | null
          scheduled_end: string | null
          scheduled_start: string | null
          shift_id: string | null
          site_id: string | null
          status: Database["public"]["Enums"]["tto_ticket_status"]
          submitted_at: string | null
          supervisor_notes: string | null
          travel_minutes: number | null
          updated_at: string
          work_date: string
          worker_id: string
          worker_notes: string | null
          worker_signed_at: string | null
          worker_signed_by: string | null
          worker_signoff_status: string
        }
        ComputedFields: never
        Insert: {
          actual_end?: string | null
          actual_start?: string | null
          agency_id: string
          anomalies?: Json | null
          approved_at?: string | null
          approved_by?: string | null
          assignment_id?: string | null
          break_minutes?: number | null
          client_id?: string | null
          created_at?: string
          double_time_hours?: number | null
          id?: string
          mileage?: number | null
          overtime_hours?: number | null
          regular_hours?: number | null
          scheduled_end?: string | null
          scheduled_start?: string | null
          shift_id?: string | null
          site_id?: string | null
          status?: Database["public"]["Enums"]["tto_ticket_status"]
          submitted_at?: string | null
          supervisor_notes?: string | null
          travel_minutes?: number | null
          updated_at?: string
          work_date: string
          worker_id: string
          worker_notes?: string | null
          worker_signed_at?: string | null
          worker_signed_by?: string | null
          worker_signoff_status?: string
        }
        Update: {
          actual_end?: string | null
          actual_start?: string | null
          agency_id?: string
          anomalies?: Json | null
          approved_at?: string | null
          approved_by?: string | null
          assignment_id?: string | null
          break_minutes?: number | null
          client_id?: string | null
          created_at?: string
          double_time_hours?: number | null
          id?: string
          mileage?: number | null
          overtime_hours?: number | null
          regular_hours?: number | null
          scheduled_end?: string | null
          scheduled_start?: string | null
          shift_id?: string | null
          site_id?: string | null
          status?: Database["public"]["Enums"]["tto_ticket_status"]
          submitted_at?: string | null
          supervisor_notes?: string | null
          travel_minutes?: number | null
          updated_at?: string
          work_date?: string
          worker_id?: string
          worker_notes?: string | null
          worker_signed_at?: string | null
          worker_signed_by?: string | null
          worker_signoff_status?: string
        }
        Relationships: []
      }
      tto_worker_signoff_links: {
        Row: {
          agency_id: string
          created_at: string
          created_by: string
          expires_at: string
          hours_snapshot: NonNullable<Json>
          id: string
          revoked_at: string | null
          time_ticket_id: string
          token_hash: string
          used_at: string | null
          worker_id: string
          worker_user_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          created_by: string
          expires_at: string
          hours_snapshot: NonNullable<Json>
          id?: string
          revoked_at?: string | null
          time_ticket_id: string
          token_hash: string
          used_at?: string | null
          worker_id: string
          worker_user_id: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          created_by?: string
          expires_at?: string
          hours_snapshot?: NonNullable<Json>
          id?: string
          revoked_at?: string | null
          time_ticket_id?: string
          token_hash?: string
          used_at?: string | null
          worker_id?: string
          worker_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tto_worker_signoff_links_time_ticket_id_fkey"
            columns: ["time_ticket_id"]
            isOneToOne: false
            referencedRelation: "tto_time_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ttos_action_ledger: {
        Row: {
          agency_id: string
          automation_id: string | null
          conflict_key: string | null
          correlation_id: string
          created_at: string
          event_id: string | null
          fingerprint: string
          id: string
          priority: number | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          automation_id?: string | null
          conflict_key?: string | null
          correlation_id: string
          created_at?: string
          event_id?: string | null
          fingerprint: string
          id?: string
          priority?: number | null
        }
        Update: {
          agency_id?: string
          automation_id?: string | null
          conflict_key?: string | null
          correlation_id?: string
          created_at?: string
          event_id?: string | null
          fingerprint?: string
          id?: string
          priority?: number | null
        }
        Relationships: []
      }
      ttos_ai_decisions: {
        Row: {
          agency_id: string
          confidence: number | null
          created_at: string
          id: string
          kind: string
          reason: string | null
          recommendation: NonNullable<Json>
          reviewed_at: string | null
          reviewer_id: string | null
          run_id: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          confidence?: number | null
          created_at?: string
          id?: string
          kind: string
          reason?: string | null
          recommendation: NonNullable<Json>
          reviewed_at?: string | null
          reviewer_id?: string | null
          run_id?: string | null
          status?: string
        }
        Update: {
          agency_id?: string
          confidence?: number | null
          created_at?: string
          id?: string
          kind?: string
          reason?: string | null
          recommendation?: NonNullable<Json>
          reviewed_at?: string | null
          reviewer_id?: string | null
          run_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "ttos_ai_decisions_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "ai_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      ttos_automation_runs: {
        Row: {
          agency_id: string
          attempts: number
          automation_id: string
          duration_ms: number | null
          error: string | null
          event_id: string | null
          id: string
          next_retry_at: string | null
          output: Json | null
          ran_at: string
          status: string
          triggered_by: string | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          attempts?: number
          automation_id: string
          duration_ms?: number | null
          error?: string | null
          event_id?: string | null
          id?: string
          next_retry_at?: string | null
          output?: Json | null
          ran_at?: string
          status: string
          triggered_by?: string | null
        }
        Update: {
          agency_id?: string
          attempts?: number
          automation_id?: string
          duration_ms?: number | null
          error?: string | null
          event_id?: string | null
          id?: string
          next_retry_at?: string | null
          output?: Json | null
          ran_at?: string
          status?: string
          triggered_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ttos_automation_runs_automation_id_fkey"
            columns: ["automation_id"]
            isOneToOne: false
            referencedRelation: "ttos_automations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ttos_automation_runs_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "ttos_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ttos_automation_runs_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "ttos_timeline"
            referencedColumns: ["id"]
          },
        ]
      }
      ttos_automation_versions: {
        Row: {
          agency_id: string
          automation_id: string
          change_kind: string
          changed_by: string | null
          created_at: string
          id: string
          note: string | null
          rolled_back_to: number | null
          snapshot: NonNullable<Json>
          version: number
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          automation_id: string
          change_kind: string
          changed_by?: string | null
          created_at?: string
          id?: string
          note?: string | null
          rolled_back_to?: number | null
          snapshot: NonNullable<Json>
          version: number
        }
        Update: {
          agency_id?: string
          automation_id?: string
          change_kind?: string
          changed_by?: string | null
          created_at?: string
          id?: string
          note?: string | null
          rolled_back_to?: number | null
          snapshot?: NonNullable<Json>
          version?: number
        }
        Relationships: []
      }
      ttos_automations: {
        Row: {
          actions: NonNullable<Json>
          agency_id: string
          approved_at: string | null
          approved_by: string | null
          conditions: NonNullable<Json>
          created_at: string
          created_by: string | null
          description: string | null
          enabled: boolean
          failure_count: number
          graph: NonNullable<Json>
          id: string
          last_run_at: string | null
          name: string
          priority: number
          require_approval: boolean
          retries: number
          success_count: number
          tags: string[]
          template_id: string | null
          trigger_event: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          actions?: NonNullable<Json>
          agency_id: string
          approved_at?: string | null
          approved_by?: string | null
          conditions?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          description?: string | null
          enabled?: boolean
          failure_count?: number
          graph?: NonNullable<Json>
          id?: string
          last_run_at?: string | null
          name: string
          priority?: number
          require_approval?: boolean
          retries?: number
          success_count?: number
          tags?: string[]
          template_id?: string | null
          trigger_event: string
          updated_at?: string
          version?: number
        }
        Update: {
          actions?: NonNullable<Json>
          agency_id?: string
          approved_at?: string | null
          approved_by?: string | null
          conditions?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          description?: string | null
          enabled?: boolean
          failure_count?: number
          graph?: NonNullable<Json>
          id?: string
          last_run_at?: string | null
          name?: string
          priority?: number
          require_approval?: boolean
          retries?: number
          success_count?: number
          tags?: string[]
          template_id?: string | null
          trigger_event?: string
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      ttos_event_subscribers: {
        Row: {
          created_at: string
          enabled: boolean
          event_pattern: string
          handler_key: string
          id: string
          module: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          event_pattern: string
          handler_key: string
          id?: string
          module: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          event_pattern?: string
          handler_key?: string
          id?: string
          module?: string
        }
        Relationships: []
      }
      ttos_events: {
        Row: {
          actor_id: string | null
          agency_id: string
          correlation_id: string | null
          created_at: string
          entity_id: string | null
          entity_type: string | null
          id: string
          metadata: NonNullable<Json>
          module: string
          name: string
          processed_at: string | null
          related_objects: NonNullable<Json>
          status: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          agency_id: string
          correlation_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          metadata?: NonNullable<Json>
          module: string
          name: string
          processed_at?: string | null
          related_objects?: NonNullable<Json>
          status?: string
        }
        Update: {
          actor_id?: string | null
          agency_id?: string
          correlation_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          metadata?: NonNullable<Json>
          module?: string
          name?: string
          processed_at?: string | null
          related_objects?: NonNullable<Json>
          status?: string
        }
        Relationships: []
      }
      ttos_jobs: {
        Row: {
          agency_id: string | null
          attempts: number
          created_at: string
          id: string
          kind: string
          last_error: string | null
          locked_by: string | null
          locked_until: string | null
          max_attempts: number
          payload: NonNullable<Json>
          result: Json | null
          run_after: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id?: string | null
          attempts?: number
          created_at?: string
          id?: string
          kind: string
          last_error?: string | null
          locked_by?: string | null
          locked_until?: string | null
          max_attempts?: number
          payload?: NonNullable<Json>
          result?: Json | null
          run_after?: string
          status?: string
          updated_at?: string
        }
        Update: {
          agency_id?: string | null
          attempts?: number
          created_at?: string
          id?: string
          kind?: string
          last_error?: string | null
          locked_by?: string | null
          locked_until?: string | null
          max_attempts?: number
          payload?: NonNullable<Json>
          result?: Json | null
          run_after?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      ttos_message_threads: {
        Row: {
          agency_id: string
          created_at: string
          created_by: string | null
          id: string
          last_message_at: string | null
          participants: string[]
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          last_message_at?: string | null
          participants?: string[]
          subject?: string | null
        }
        Update: {
          agency_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          last_message_at?: string | null
          participants?: string[]
          subject?: string | null
        }
        Relationships: []
      }
      ttos_messages: {
        Row: {
          attachments: NonNullable<Json>
          body: string
          created_at: string
          id: string
          read_by: string[]
          sender_id: string
          thread_id: string
        }
        ComputedFields: never
        Insert: {
          attachments?: NonNullable<Json>
          body: string
          created_at?: string
          id?: string
          read_by?: string[]
          sender_id: string
          thread_id: string
        }
        Update: {
          attachments?: NonNullable<Json>
          body?: string
          created_at?: string
          id?: string
          read_by?: string[]
          sender_id?: string
          thread_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ttos_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "ttos_message_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      ttos_notification_deliveries: {
        Row: {
          acknowledged_at: string | null
          agency_id: string
          attempts: number
          channel: string
          created_at: string
          delivered_at: string | null
          id: string
          last_error: string | null
          notification_id: string
          opened_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          acknowledged_at?: string | null
          agency_id: string
          attempts?: number
          channel: string
          created_at?: string
          delivered_at?: string | null
          id?: string
          last_error?: string | null
          notification_id: string
          opened_at?: string | null
          status?: string
        }
        Update: {
          acknowledged_at?: string | null
          agency_id?: string
          attempts?: number
          channel?: string
          created_at?: string
          delivered_at?: string | null
          id?: string
          last_error?: string | null
          notification_id?: string
          opened_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "ttos_notification_deliveries_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      ttos_notifications: {
        Row: {
          agency_id: string
          body: string | null
          created_at: string
          entity_id: string | null
          entity_type: string | null
          id: string
          level: string
          metadata: NonNullable<Json>
          read_at: string | null
          recipient_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          body?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          level?: string
          metadata?: NonNullable<Json>
          read_at?: string | null
          recipient_id: string
          title: string
        }
        Update: {
          agency_id?: string
          body?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          level?: string
          metadata?: NonNullable<Json>
          read_at?: string | null
          recipient_id?: string
          title?: string
        }
        Relationships: []
      }
      ttos_org_settings: {
        Row: {
          agency_id: string
          ai_preferences: NonNullable<Json>
          approval_rules: NonNullable<Json>
          automation_defaults: NonNullable<Json>
          branding: NonNullable<Json>
          compliance_defaults: NonNullable<Json>
          document_retention: NonNullable<Json>
          notifications: NonNullable<Json>
          payroll_defaults: NonNullable<Json>
          security_policies: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          ai_preferences?: NonNullable<Json>
          approval_rules?: NonNullable<Json>
          automation_defaults?: NonNullable<Json>
          branding?: NonNullable<Json>
          compliance_defaults?: NonNullable<Json>
          document_retention?: NonNullable<Json>
          notifications?: NonNullable<Json>
          payroll_defaults?: NonNullable<Json>
          security_policies?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          agency_id?: string
          ai_preferences?: NonNullable<Json>
          approval_rules?: NonNullable<Json>
          automation_defaults?: NonNullable<Json>
          branding?: NonNullable<Json>
          compliance_defaults?: NonNullable<Json>
          document_retention?: NonNullable<Json>
          notifications?: NonNullable<Json>
          payroll_defaults?: NonNullable<Json>
          security_policies?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      ttos_search_index: {
        Row: {
          agency_id: string
          body: string | null
          entity_id: string
          entity_type: string
          id: string
          subtitle: string | null
          tags: string[]
          title: string
          tsv: unknown
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          body?: string | null
          entity_id: string
          entity_type: string
          id?: string
          subtitle?: string | null
          tags?: string[]
          title: string
          tsv?: unknown
          updated_at?: string
        }
        Update: {
          agency_id?: string
          body?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          subtitle?: string | null
          tags?: string[]
          title?: string
          tsv?: unknown
          updated_at?: string
        }
        Relationships: []
      }
      ttos_tasks: {
        Row: {
          agency_id: string
          completed_at: string | null
          created_at: string
          created_by: string | null
          dependencies: string[]
          description: string | null
          due_at: string | null
          entity_id: string | null
          entity_type: string | null
          id: string
          metadata: NonNullable<Json>
          owner_id: string | null
          priority: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          dependencies?: string[]
          description?: string | null
          due_at?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          metadata?: NonNullable<Json>
          owner_id?: string | null
          priority?: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          agency_id?: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          dependencies?: string[]
          description?: string | null
          due_at?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          metadata?: NonNullable<Json>
          owner_id?: string | null
          priority?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      twin_capabilities: {
        Row: {
          agency_id: string
          confidence: number | null
          created_at: string
          evidence: NonNullable<Json>
          id: string
          kind: string
          label: string
          last_evidenced_at: string | null
          metadata: NonNullable<Json>
          proficiency: number | null
          twin_id: string
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          confidence?: number | null
          created_at?: string
          evidence?: NonNullable<Json>
          id?: string
          kind: string
          label: string
          last_evidenced_at?: string | null
          metadata?: NonNullable<Json>
          proficiency?: number | null
          twin_id: string
          updated_at?: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          confidence?: number | null
          created_at?: string
          evidence?: NonNullable<Json>
          id?: string
          kind?: string
          label?: string
          last_evidenced_at?: string | null
          metadata?: NonNullable<Json>
          proficiency?: number | null
          twin_id?: string
          updated_at?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "twin_capabilities_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "twin_capabilities_twin_id_fkey"
            columns: ["twin_id"]
            isOneToOne: false
            referencedRelation: "worker_twins"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "twin_capabilities_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "twin_capabilities_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "twin_capabilities_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      twin_learning_events: {
        Row: {
          agency_id: string
          created_at: string
          event_type: string
          id: string
          impact: NonNullable<Json>
          occurred_at: string
          payload: NonNullable<Json>
          source: string
          twin_id: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          event_type: string
          id?: string
          impact?: NonNullable<Json>
          occurred_at?: string
          payload?: NonNullable<Json>
          source: string
          twin_id: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          event_type?: string
          id?: string
          impact?: NonNullable<Json>
          occurred_at?: string
          payload?: NonNullable<Json>
          source?: string
          twin_id?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "twin_learning_events_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "twin_learning_events_twin_id_fkey"
            columns: ["twin_id"]
            isOneToOne: false
            referencedRelation: "worker_twins"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "twin_learning_events_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "twin_learning_events_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "twin_learning_events_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      twin_models: {
        Row: {
          agency_id: string | null
          created_at: string
          endpoint: string | null
          feature_set: NonNullable<Json>
          id: string
          metadata: NonNullable<Json>
          name: string
          purpose: string | null
          status: string
          updated_at: string
          version: string
        }
        ComputedFields: never
        Insert: {
          agency_id?: string | null
          created_at?: string
          endpoint?: string | null
          feature_set?: NonNullable<Json>
          id?: string
          metadata?: NonNullable<Json>
          name: string
          purpose?: string | null
          status?: string
          updated_at?: string
          version: string
        }
        Update: {
          agency_id?: string | null
          created_at?: string
          endpoint?: string | null
          feature_set?: NonNullable<Json>
          id?: string
          metadata?: NonNullable<Json>
          name?: string
          purpose?: string | null
          status?: string
          updated_at?: string
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "twin_models_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      twin_predictions: {
        Row: {
          agency_id: string
          confidence: number | null
          created_at: string
          evidence: NonNullable<Json>
          horizon: string | null
          id: string
          kind: string
          model_id: string | null
          produced_at: string
          reasoning: string | null
          twin_id: string
          value: NonNullable<Json>
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          confidence?: number | null
          created_at?: string
          evidence?: NonNullable<Json>
          horizon?: string | null
          id?: string
          kind: string
          model_id?: string | null
          produced_at?: string
          reasoning?: string | null
          twin_id: string
          value?: NonNullable<Json>
          worker_id: string
        }
        Update: {
          agency_id?: string
          confidence?: number | null
          created_at?: string
          evidence?: NonNullable<Json>
          horizon?: string | null
          id?: string
          kind?: string
          model_id?: string | null
          produced_at?: string
          reasoning?: string | null
          twin_id?: string
          value?: NonNullable<Json>
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "twin_predictions_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "twin_predictions_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "twin_models"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "twin_predictions_twin_id_fkey"
            columns: ["twin_id"]
            isOneToOne: false
            referencedRelation: "worker_twins"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "twin_predictions_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "twin_predictions_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "twin_predictions_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      twin_recommendations: {
        Row: {
          agency_id: string
          body: string | null
          confidence: number | null
          created_at: string
          evidence: NonNullable<Json>
          expires_at: string | null
          id: string
          kind: string
          reasoning: string | null
          score: number | null
          status: string
          title: string
          twin_id: string
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          body?: string | null
          confidence?: number | null
          created_at?: string
          evidence?: NonNullable<Json>
          expires_at?: string | null
          id?: string
          kind: string
          reasoning?: string | null
          score?: number | null
          status?: string
          title: string
          twin_id: string
          updated_at?: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          body?: string | null
          confidence?: number | null
          created_at?: string
          evidence?: NonNullable<Json>
          expires_at?: string | null
          id?: string
          kind?: string
          reasoning?: string | null
          score?: number | null
          status?: string
          title?: string
          twin_id?: string
          updated_at?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "twin_recommendations_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "twin_recommendations_twin_id_fkey"
            columns: ["twin_id"]
            isOneToOne: false
            referencedRelation: "worker_twins"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "twin_recommendations_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "twin_recommendations_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "twin_recommendations_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      twin_relationships: {
        Row: {
          agency_id: string
          created_at: string
          id: string
          metadata: NonNullable<Json>
          related_entity: string
          related_id: string | null
          relationship: string
          strength: number | null
          twin_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          related_entity: string
          related_id?: string | null
          relationship: string
          strength?: number | null
          twin_id: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          related_entity?: string
          related_id?: string | null
          relationship?: string
          strength?: number | null
          twin_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "twin_relationships_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "twin_relationships_twin_id_fkey"
            columns: ["twin_id"]
            isOneToOne: false
            referencedRelation: "worker_twins"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      woic_access_audit: {
        Row: {
          access: string | null
          actor_id: string | null
          actor_roles: string[]
          agency_id: string | null
          created_at: string
          decision: string
          function_name: string
          id: string
          ip_address: string | null
          module: string | null
          operation: string
          reason: string | null
          resource: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          access?: string | null
          actor_id?: string | null
          actor_roles?: string[]
          agency_id?: string | null
          created_at?: string
          decision: string
          function_name: string
          id?: string
          ip_address?: string | null
          module?: string | null
          operation: string
          reason?: string | null
          resource?: string | null
          user_agent?: string | null
        }
        Update: {
          access?: string | null
          actor_id?: string | null
          actor_roles?: string[]
          agency_id?: string | null
          created_at?: string
          decision?: string
          function_name?: string
          id?: string
          ip_address?: string | null
          module?: string | null
          operation?: string
          reason?: string | null
          resource?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      woic_api_registry: {
        Row: {
          action: string
          description: string
          id: string
          request_schema: NonNullable<Json>
          response_schema: NonNullable<Json>
          service: string
          updated_at: string
          version: string
        }
        ComputedFields: never
        Insert: {
          action: string
          description?: string
          id?: string
          request_schema?: NonNullable<Json>
          response_schema?: NonNullable<Json>
          service: string
          updated_at?: string
          version?: string
        }
        Update: {
          action?: string
          description?: string
          id?: string
          request_schema?: NonNullable<Json>
          response_schema?: NonNullable<Json>
          service?: string
          updated_at?: string
          version?: string
        }
        Relationships: []
      }
      woic_cache: {
        Row: {
          agency_id: string
          cache_key: string
          created_at: string
          expires_at: string
          id: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          cache_key: string
          created_at?: string
          expires_at: string
          id?: string
          value: NonNullable<Json>
        }
        Update: {
          agency_id?: string
          cache_key?: string
          created_at?: string
          expires_at?: string
          id?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      woic_cognitive_requests: {
        Row: {
          agency_id: string
          cached: boolean
          created_at: string
          error: string | null
          id: string
          input: NonNullable<Json>
          latency_ms: number | null
          model: string | null
          operation: string
          output: Json | null
          service: string
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          cached?: boolean
          created_at?: string
          error?: string | null
          id?: string
          input?: NonNullable<Json>
          latency_ms?: number | null
          model?: string | null
          operation: string
          output?: Json | null
          service: string
          status?: string
          user_id?: string | null
        }
        Update: {
          agency_id?: string
          cached?: boolean
          created_at?: string
          error?: string | null
          id?: string
          input?: NonNullable<Json>
          latency_ms?: number | null
          model?: string | null
          operation?: string
          output?: Json | null
          service?: string
          status?: string
          user_id?: string | null
        }
        Relationships: []
      }
      woic_communications: {
        Row: {
          agency_id: string
          audience: string
          body: string
          channel: string
          context: NonNullable<Json>
          created_at: string
          created_by: string | null
          id: string
          language: string
          status: string
          subject: string | null
          tone: string | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          audience: string
          body: string
          channel: string
          context?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          id?: string
          language?: string
          status?: string
          subject?: string | null
          tone?: string | null
        }
        Update: {
          agency_id?: string
          audience?: string
          body?: string
          channel?: string
          context?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          id?: string
          language?: string
          status?: string
          subject?: string | null
          tone?: string | null
        }
        Relationships: []
      }
      woic_compliance_events: {
        Row: {
          agency_id: string
          created_at: string
          effective_at: string | null
          evidence_url: string | null
          expires_at: string | null
          id: string
          identity_id: string | null
          metadata: NonNullable<Json>
          next_action_at: string | null
          rule_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          effective_at?: string | null
          evidence_url?: string | null
          expires_at?: string | null
          id?: string
          identity_id?: string | null
          metadata?: NonNullable<Json>
          next_action_at?: string | null
          rule_id: string
          status: string
          updated_at?: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          effective_at?: string | null
          evidence_url?: string | null
          expires_at?: string | null
          id?: string
          identity_id?: string | null
          metadata?: NonNullable<Json>
          next_action_at?: string | null
          rule_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "woic_compliance_events_identity_id_fkey"
            columns: ["identity_id"]
            isOneToOne: false
            referencedRelation: "woic_identities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "woic_compliance_events_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "woic_compliance_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      woic_compliance_rules: {
        Row: {
          active: boolean
          agency_id: string | null
          applies_to: NonNullable<Json>
          cadence: string
          code: string
          created_at: string
          custom_days: number | null
          description: string | null
          grace_days: number
          id: string
          kind: string
          name: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          agency_id?: string | null
          applies_to?: NonNullable<Json>
          cadence?: string
          code: string
          created_at?: string
          custom_days?: number | null
          description?: string | null
          grace_days?: number
          id?: string
          kind: string
          name: string
        }
        Update: {
          active?: boolean
          agency_id?: string | null
          applies_to?: NonNullable<Json>
          cadence?: string
          code?: string
          created_at?: string
          custom_days?: number | null
          description?: string | null
          grace_days?: number
          id?: string
          kind?: string
          name?: string
        }
        Relationships: []
      }
      woic_context_sessions: {
        Row: {
          active_role: string | null
          agency_id: string
          compliance_state: NonNullable<Json>
          current_client_id: string | null
          current_job_id: string | null
          current_worker_id: string | null
          current_workflow: string | null
          id: string
          recent_activity: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active_role?: string | null
          agency_id: string
          compliance_state?: NonNullable<Json>
          current_client_id?: string | null
          current_job_id?: string | null
          current_worker_id?: string | null
          current_workflow?: string | null
          id?: string
          recent_activity?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          active_role?: string | null
          agency_id?: string
          compliance_state?: NonNullable<Json>
          current_client_id?: string | null
          current_job_id?: string | null
          current_worker_id?: string | null
          current_workflow?: string | null
          id?: string
          recent_activity?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      woic_conversation_messages: {
        Row: {
          body: string
          channel: string
          conversation_id: string
          created_at: string
          direction: string
          id: string
          metadata: NonNullable<Json>
          sender: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string
          channel: string
          conversation_id: string
          created_at?: string
          direction: string
          id?: string
          metadata?: NonNullable<Json>
          sender?: string | null
        }
        Update: {
          body?: string
          channel?: string
          conversation_id?: string
          created_at?: string
          direction?: string
          id?: string
          metadata?: NonNullable<Json>
          sender?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "woic_conversation_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "woic_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      woic_conversations: {
        Row: {
          agency_id: string
          channels: string[]
          created_at: string
          entity_id: string | null
          entity_type: string | null
          id: string
          last_activity_at: string
          participants: NonNullable<Json>
          subject: string
          summary: string | null
          unanswered: boolean
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          channels?: string[]
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          last_activity_at?: string
          participants?: NonNullable<Json>
          subject?: string
          summary?: string | null
          unanswered?: boolean
        }
        Update: {
          agency_id?: string
          channels?: string[]
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          last_activity_at?: string
          participants?: NonNullable<Json>
          subject?: string
          summary?: string | null
          unanswered?: boolean
        }
        Relationships: []
      }
      woic_decision_evidence: {
        Row: {
          created_at: string
          data: NonNullable<Json>
          decision_id: string
          id: string
          kind: string
          ref_entity: string | null
          ref_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: NonNullable<Json>
          decision_id: string
          id?: string
          kind: string
          ref_entity?: string | null
          ref_id?: string | null
        }
        Update: {
          created_at?: string
          data?: NonNullable<Json>
          decision_id?: string
          id?: string
          kind?: string
          ref_entity?: string | null
          ref_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "woic_decision_evidence_decision_id_fkey"
            columns: ["decision_id"]
            isOneToOne: false
            referencedRelation: "woic_decisions"
            referencedColumns: ["id"]
          },
        ]
      }
      woic_decisions: {
        Row: {
          agency_id: string
          alternative_options: NonNullable<Json>
          approver_id: string | null
          confidence: number
          created_at: string
          id: string
          impact: string
          kind: string
          outcome: string | null
          reasoning: string
          risk: string
          source: NonNullable<Json>
          subject_entity: string | null
          subject_id: string | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          alternative_options?: NonNullable<Json>
          approver_id?: string | null
          confidence?: number
          created_at?: string
          id?: string
          impact?: string
          kind: string
          outcome?: string | null
          reasoning?: string
          risk?: string
          source?: NonNullable<Json>
          subject_entity?: string | null
          subject_id?: string | null
        }
        Update: {
          agency_id?: string
          alternative_options?: NonNullable<Json>
          approver_id?: string | null
          confidence?: number
          created_at?: string
          id?: string
          impact?: string
          kind?: string
          outcome?: string | null
          reasoning?: string
          risk?: string
          source?: NonNullable<Json>
          subject_entity?: string | null
          subject_id?: string | null
        }
        Relationships: []
      }
      woic_executive_briefs: {
        Row: {
          agency_id: string
          created_at: string
          created_by: string | null
          id: string
          kind: string
          metrics: NonNullable<Json>
          period_end: string | null
          period_start: string | null
          sections: NonNullable<Json>
          summary: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          kind: string
          metrics?: NonNullable<Json>
          period_end?: string | null
          period_start?: string | null
          sections?: NonNullable<Json>
          summary?: string | null
          title: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          kind?: string
          metrics?: NonNullable<Json>
          period_end?: string | null
          period_start?: string | null
          sections?: NonNullable<Json>
          summary?: string | null
          title?: string
        }
        Relationships: []
      }
      woic_feedback: {
        Row: {
          agency_id: string
          correction: string | null
          created_at: string
          id: string
          metadata: NonNullable<Json>
          signal: string
          target_id: string | null
          target_kind: string
          user_id: string | null
          weight: number
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          correction?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          signal: string
          target_id?: string | null
          target_kind: string
          user_id?: string | null
          weight?: number
        }
        Update: {
          agency_id?: string
          correction?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          signal?: string
          target_id?: string | null
          target_kind?: string
          user_id?: string | null
          weight?: number
        }
        Relationships: []
      }
      woic_graph_edges: {
        Row: {
          agency_id: string
          attributes: NonNullable<Json>
          confidence: number
          created_at: string
          from_id: string
          id: string
          relation: string
          to_id: string
          valid_from: string
          valid_to: string | null
          weight: number
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          attributes?: NonNullable<Json>
          confidence?: number
          created_at?: string
          from_id: string
          id?: string
          relation: string
          to_id: string
          valid_from?: string
          valid_to?: string | null
          weight?: number
        }
        Update: {
          agency_id?: string
          attributes?: NonNullable<Json>
          confidence?: number
          created_at?: string
          from_id?: string
          id?: string
          relation?: string
          to_id?: string
          valid_from?: string
          valid_to?: string | null
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "woic_graph_edges_from_id_fkey"
            columns: ["from_id"]
            isOneToOne: false
            referencedRelation: "woic_graph_entities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "woic_graph_edges_to_id_fkey"
            columns: ["to_id"]
            isOneToOne: false
            referencedRelation: "woic_graph_entities"
            referencedColumns: ["id"]
          },
        ]
      }
      woic_graph_entities: {
        Row: {
          agency_id: string
          attributes: NonNullable<Json>
          created_at: string
          entity_key: string
          entity_type: string
          id: string
          label: string
          ref_entity: string | null
          ref_id: string | null
          updated_at: string
          valid_from: string
          valid_to: string | null
          weight: number
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          attributes?: NonNullable<Json>
          created_at?: string
          entity_key: string
          entity_type: string
          id?: string
          label: string
          ref_entity?: string | null
          ref_id?: string | null
          updated_at?: string
          valid_from?: string
          valid_to?: string | null
          weight?: number
        }
        Update: {
          agency_id?: string
          attributes?: NonNullable<Json>
          created_at?: string
          entity_key?: string
          entity_type?: string
          id?: string
          label?: string
          ref_entity?: string | null
          ref_id?: string | null
          updated_at?: string
          valid_from?: string
          valid_to?: string | null
          weight?: number
        }
        Relationships: []
      }
      woic_graph_node_types: {
        Row: {
          category: string
          color: string | null
          created_at: string
          description: string | null
          icon: string | null
          id: string
          key: string
          label: string
        }
        ComputedFields: never
        Insert: {
          category: string
          color?: string | null
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          key: string
          label: string
        }
        Update: {
          category?: string
          color?: string | null
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          key?: string
          label?: string
        }
        Relationships: []
      }
      woic_graph_query_cache: {
        Row: {
          agency_id: string
          api: string
          created_at: string
          expires_at: string
          id: string
          query_key: string
          result: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          api: string
          created_at?: string
          expires_at: string
          id?: string
          query_key: string
          result: NonNullable<Json>
        }
        Update: {
          agency_id?: string
          api?: string
          created_at?: string
          expires_at?: string
          id?: string
          query_key?: string
          result?: NonNullable<Json>
        }
        Relationships: []
      }
      woic_graph_relation_types: {
        Row: {
          category: string
          created_at: string
          description: string | null
          directed: boolean
          from_types: string[]
          id: string
          key: string
          label: string
          to_types: string[]
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          description?: string | null
          directed?: boolean
          from_types?: string[]
          id?: string
          key: string
          label: string
          to_types?: string[]
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          directed?: boolean
          from_types?: string[]
          id?: string
          key?: string
          label?: string
          to_types?: string[]
        }
        Relationships: []
      }
      woic_identities: {
        Row: {
          activity_score: number
          ai_profile: NonNullable<Json>
          auth_user_id: string | null
          availability: NonNullable<Json>
          behavior_profile: NonNullable<Json>
          certifications: NonNullable<Json>
          communication_prefs: NonNullable<Json>
          created_at: string
          display_name: string
          documents: NonNullable<Json>
          education: NonNullable<Json>
          employment_history: NonNullable<Json>
          id: string
          knowledge_profile: NonNullable<Json>
          licenses: NonNullable<Json>
          primary_email: string | null
          primary_phone: string | null
          reputation_score: number
          security_settings: NonNullable<Json>
          skills: NonNullable<Json>
          training_history: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activity_score?: number
          ai_profile?: NonNullable<Json>
          auth_user_id?: string | null
          availability?: NonNullable<Json>
          behavior_profile?: NonNullable<Json>
          certifications?: NonNullable<Json>
          communication_prefs?: NonNullable<Json>
          created_at?: string
          display_name?: string
          documents?: NonNullable<Json>
          education?: NonNullable<Json>
          employment_history?: NonNullable<Json>
          id?: string
          knowledge_profile?: NonNullable<Json>
          licenses?: NonNullable<Json>
          primary_email?: string | null
          primary_phone?: string | null
          reputation_score?: number
          security_settings?: NonNullable<Json>
          skills?: NonNullable<Json>
          training_history?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          activity_score?: number
          ai_profile?: NonNullable<Json>
          auth_user_id?: string | null
          availability?: NonNullable<Json>
          behavior_profile?: NonNullable<Json>
          certifications?: NonNullable<Json>
          communication_prefs?: NonNullable<Json>
          created_at?: string
          display_name?: string
          documents?: NonNullable<Json>
          education?: NonNullable<Json>
          employment_history?: NonNullable<Json>
          id?: string
          knowledge_profile?: NonNullable<Json>
          licenses?: NonNullable<Json>
          primary_email?: string | null
          primary_phone?: string | null
          reputation_score?: number
          security_settings?: NonNullable<Json>
          skills?: NonNullable<Json>
          training_history?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      woic_identity_memberships: {
        Row: {
          agency_id: string
          created_at: string
          id: string
          identity_id: string
          kind: string
          metadata: NonNullable<Json>
          status: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          id?: string
          identity_id: string
          kind: string
          metadata?: NonNullable<Json>
          status?: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          id?: string
          identity_id?: string
          kind?: string
          metadata?: NonNullable<Json>
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "woic_identity_memberships_identity_id_fkey"
            columns: ["identity_id"]
            isOneToOne: false
            referencedRelation: "woic_identities"
            referencedColumns: ["id"]
          },
        ]
      }
      woic_knowledge_articles: {
        Row: {
          agency_id: string
          body: string
          category_id: string | null
          created_at: string
          created_by: string | null
          id: string
          permissions: NonNullable<Json>
          status: string
          tags: string[]
          title: string
          tsv: unknown
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          body?: string
          category_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          permissions?: NonNullable<Json>
          status?: string
          tags?: string[]
          title: string
          tsv?: unknown
          updated_at?: string
          version?: number
        }
        Update: {
          agency_id?: string
          body?: string
          category_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          permissions?: NonNullable<Json>
          status?: string
          tags?: string[]
          title?: string
          tsv?: unknown
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "woic_knowledge_articles_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "woic_knowledge_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      woic_knowledge_categories: {
        Row: {
          agency_id: string
          created_at: string
          id: string
          name: string
          parent_id: string | null
          slug: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          id?: string
          name: string
          parent_id?: string | null
          slug: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          id?: string
          name?: string
          parent_id?: string | null
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "woic_knowledge_categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "woic_knowledge_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      woic_knowledge_vectors: {
        Row: {
          agency_id: string
          article_id: string
          created_at: string
          embedding: string
          model: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          article_id: string
          created_at?: string
          embedding: string
          model?: string
        }
        Update: {
          agency_id?: string
          article_id?: string
          created_at?: string
          embedding?: string
          model?: string
        }
        Relationships: [
          {
            foreignKeyName: "woic_knowledge_vectors_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: true
            referencedRelation: "woic_knowledge_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      woic_knowledge_versions: {
        Row: {
          article_id: string
          body: string
          edited_at: string
          edited_by: string | null
          id: string
          tags: string[]
          title: string
          version: number
        }
        ComputedFields: never
        Insert: {
          article_id: string
          body: string
          edited_at?: string
          edited_by?: string | null
          id?: string
          tags?: string[]
          title: string
          version: number
        }
        Update: {
          article_id?: string
          body?: string
          edited_at?: string
          edited_by?: string | null
          id?: string
          tags?: string[]
          title?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "woic_knowledge_versions_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "woic_knowledge_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      woic_learning_history: {
        Row: {
          agency_id: string
          created_at: string
          id: string
          kind: string
          outcome: NonNullable<Json>
          prediction_id: string | null
          subject_entity: string | null
          subject_id: string | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          id?: string
          kind: string
          outcome: NonNullable<Json>
          prediction_id?: string | null
          subject_entity?: string | null
          subject_id?: string | null
        }
        Update: {
          agency_id?: string
          created_at?: string
          id?: string
          kind?: string
          outcome?: NonNullable<Json>
          prediction_id?: string | null
          subject_entity?: string | null
          subject_id?: string | null
        }
        Relationships: []
      }
      woic_memory: {
        Row: {
          agency_id: string
          content: string
          created_at: string
          created_by: string | null
          embedding: string | null
          expires_at: string | null
          id: string
          importance: number
          kind: string
          metadata: NonNullable<Json>
          scope: string
          source_entity: string | null
          source_id: string | null
          tags: string[]
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          content: string
          created_at?: string
          created_by?: string | null
          embedding?: string | null
          expires_at?: string | null
          id?: string
          importance?: number
          kind?: string
          metadata?: NonNullable<Json>
          scope?: string
          source_entity?: string | null
          source_id?: string | null
          tags?: string[]
          title?: string | null
          updated_at?: string
        }
        Update: {
          agency_id?: string
          content?: string
          created_at?: string
          created_by?: string | null
          embedding?: string | null
          expires_at?: string | null
          id?: string
          importance?: number
          kind?: string
          metadata?: NonNullable<Json>
          scope?: string
          source_entity?: string | null
          source_id?: string | null
          tags?: string[]
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      woic_org_memory: {
        Row: {
          agency_id: string
          created_at: string
          id: string
          key: string
          kind: string
          updated_at: string
          value: NonNullable<Json>
          weight: number
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          id?: string
          key: string
          kind: string
          updated_at?: string
          value: NonNullable<Json>
          weight?: number
        }
        Update: {
          agency_id?: string
          created_at?: string
          id?: string
          key?: string
          kind?: string
          updated_at?: string
          value?: NonNullable<Json>
          weight?: number
        }
        Relationships: []
      }
      woic_prediction_models: {
        Row: {
          agency_id: string | null
          created_at: string
          description: string | null
          endpoint: string | null
          feature_set: NonNullable<Json>
          id: string
          name: string
          status: string
          version: string
        }
        ComputedFields: never
        Insert: {
          agency_id?: string | null
          created_at?: string
          description?: string | null
          endpoint?: string | null
          feature_set?: NonNullable<Json>
          id?: string
          name: string
          status?: string
          version?: string
        }
        Update: {
          agency_id?: string | null
          created_at?: string
          description?: string | null
          endpoint?: string | null
          feature_set?: NonNullable<Json>
          id?: string
          name?: string
          status?: string
          version?: string
        }
        Relationships: []
      }
      woic_prediction_results: {
        Row: {
          agency_id: string
          confidence: number
          features_snapshot: NonNullable<Json>
          id: string
          model_id: string
          prediction: NonNullable<Json>
          produced_at: string
          subject_entity: string
          subject_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          confidence?: number
          features_snapshot?: NonNullable<Json>
          id?: string
          model_id: string
          prediction: NonNullable<Json>
          produced_at?: string
          subject_entity: string
          subject_id: string
        }
        Update: {
          agency_id?: string
          confidence?: number
          features_snapshot?: NonNullable<Json>
          id?: string
          model_id?: string
          prediction?: NonNullable<Json>
          produced_at?: string
          subject_entity?: string
          subject_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "woic_prediction_results_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "woic_prediction_models"
            referencedColumns: ["id"]
          },
        ]
      }
      woic_reasoning_gateway_state: {
        Row: {
          agency_id: string
          created_at: string
          message: string
          status: number
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          message: string
          status: number
        }
        Update: {
          agency_id?: string
          created_at?: string
          message?: string
          status?: number
        }
        Relationships: [
          {
            foreignKeyName: "woic_reasoning_gateway_state_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: true
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      woic_reasoning_review_actions: {
        Row: {
          actor_id: string
          agency_id: string
          capability: string
          created_at: string
          id: string
          item_id: string
          review_id: string
        }
        ComputedFields: never
        Insert: {
          actor_id: string
          agency_id: string
          capability: string
          created_at?: string
          id?: string
          item_id: string
          review_id: string
        }
        Update: {
          actor_id?: string
          agency_id?: string
          capability?: string
          created_at?: string
          id?: string
          item_id?: string
          review_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "woic_reasoning_review_actions_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "woic_reasoning_review_actions_review_id_fkey"
            columns: ["review_id"]
            isOneToOne: false
            referencedRelation: "woic_reasoning_reviews"
            referencedColumns: ["id"]
          },
        ]
      }
      woic_reasoning_reviews: {
        Row: {
          agency_id: string
          created_at: string
          error: string | null
          id: string
          requested_by: string
          result: Json | null
          status: string
          trace_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          error?: string | null
          id?: string
          requested_by: string
          result?: Json | null
          status?: string
          trace_id: string
          updated_at?: string
        }
        Update: {
          agency_id?: string
          created_at?: string
          error?: string | null
          id?: string
          requested_by?: string
          result?: Json | null
          status?: string
          trace_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "woic_reasoning_reviews_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "woic_reasoning_reviews_trace_id_fkey"
            columns: ["trace_id"]
            isOneToOne: false
            referencedRelation: "woic_reasoning_traces"
            referencedColumns: ["id"]
          },
        ]
      }
      woic_reasoning_simulations: {
        Row: {
          agency_id: string
          completed_at: string | null
          created_at: string
          error: string | null
          id: string
          item_id: string
          requested_by: string
          result: Json | null
          review_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          completed_at?: string | null
          created_at?: string
          error?: string | null
          id?: string
          item_id: string
          requested_by: string
          result?: Json | null
          review_id: string
          status?: string
        }
        Update: {
          agency_id?: string
          completed_at?: string | null
          created_at?: string
          error?: string | null
          id?: string
          item_id?: string
          requested_by?: string
          result?: Json | null
          review_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "woic_reasoning_simulations_review_id_fkey"
            columns: ["review_id"]
            isOneToOne: false
            referencedRelation: "woic_reasoning_reviews"
            referencedColumns: ["id"]
          },
        ]
      }
      woic_reasoning_steps: {
        Row: {
          agency_id: string
          confidence: number | null
          content: string | null
          created_at: string
          data: NonNullable<Json>
          id: string
          kind: string
          step_no: number
          trace_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          confidence?: number | null
          content?: string | null
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          kind: string
          step_no: number
          trace_id: string
        }
        Update: {
          agency_id?: string
          confidence?: number | null
          content?: string | null
          created_at?: string
          data?: NonNullable<Json>
          id?: string
          kind?: string
          step_no?: number
          trace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "woic_reasoning_steps_trace_id_fkey"
            columns: ["trace_id"]
            isOneToOne: false
            referencedRelation: "woic_reasoning_traces"
            referencedColumns: ["id"]
          },
        ]
      }
      woic_reasoning_traces: {
        Row: {
          agency_id: string
          alternatives: NonNullable<Json>
          conclusion: string | null
          confidence: number | null
          created_at: string
          domain: string
          evidence: NonNullable<Json>
          explanation: string | null
          id: string
          question: string
          risk: NonNullable<Json>
          status: string
          subject_entity: string | null
          subject_id: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          alternatives?: NonNullable<Json>
          conclusion?: string | null
          confidence?: number | null
          created_at?: string
          domain: string
          evidence?: NonNullable<Json>
          explanation?: string | null
          id?: string
          question: string
          risk?: NonNullable<Json>
          status?: string
          subject_entity?: string | null
          subject_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          agency_id?: string
          alternatives?: NonNullable<Json>
          conclusion?: string | null
          confidence?: number | null
          created_at?: string
          domain?: string
          evidence?: NonNullable<Json>
          explanation?: string | null
          id?: string
          question?: string
          risk?: NonNullable<Json>
          status?: string
          subject_entity?: string | null
          subject_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      woic_recommendations: {
        Row: {
          agency_id: string
          created_at: string
          expires_at: string | null
          id: string
          kind: string
          reasoning: string
          score: number
          status: string
          subject_entity: string | null
          subject_id: string | null
          target_entity: string | null
          target_id: string | null
          updated_at: string
          why: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          created_at?: string
          expires_at?: string | null
          id?: string
          kind: string
          reasoning?: string
          score?: number
          status?: string
          subject_entity?: string | null
          subject_id?: string | null
          target_entity?: string | null
          target_id?: string | null
          updated_at?: string
          why?: NonNullable<Json>
        }
        Update: {
          agency_id?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          kind?: string
          reasoning?: string
          score?: number
          status?: string
          subject_entity?: string | null
          subject_id?: string | null
          target_entity?: string | null
          target_id?: string | null
          updated_at?: string
          why?: NonNullable<Json>
        }
        Relationships: []
      }
      woic_security_signals: {
        Row: {
          agency_id: string
          detail: string | null
          detected_at: string
          evidence: NonNullable<Json>
          id: string
          kind: string
          resolved_at: string | null
          severity: string
          status: string
          subject_entity: string | null
          subject_id: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          detail?: string | null
          detected_at?: string
          evidence?: NonNullable<Json>
          id?: string
          kind: string
          resolved_at?: string | null
          severity?: string
          status?: string
          subject_entity?: string | null
          subject_id?: string | null
          title: string
        }
        Update: {
          agency_id?: string
          detail?: string | null
          detected_at?: string
          evidence?: NonNullable<Json>
          id?: string
          kind?: string
          resolved_at?: string | null
          severity?: string
          status?: string
          subject_entity?: string | null
          subject_id?: string | null
          title?: string
        }
        Relationships: []
      }
      woic_service_registry: {
        Row: {
          description: string
          endpoint: string | null
          id: string
          metadata: NonNullable<Json>
          service: string
          status: string
          updated_at: string
          version: string
        }
        ComputedFields: never
        Insert: {
          description?: string
          endpoint?: string | null
          id?: string
          metadata?: NonNullable<Json>
          service: string
          status?: string
          updated_at?: string
          version?: string
        }
        Update: {
          description?: string
          endpoint?: string | null
          id?: string
          metadata?: NonNullable<Json>
          service?: string
          status?: string
          updated_at?: string
          version?: string
        }
        Relationships: []
      }
      woic_simulations: {
        Row: {
          agency_id: string
          confidence: number | null
          created_at: string
          created_by: string | null
          id: string
          inputs: NonNullable<Json>
          recommendations: NonNullable<Json>
          results: NonNullable<Json>
          scenario: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          confidence?: number | null
          created_at?: string
          created_by?: string | null
          id?: string
          inputs?: NonNullable<Json>
          recommendations?: NonNullable<Json>
          results?: NonNullable<Json>
          scenario: string
        }
        Update: {
          agency_id?: string
          confidence?: number | null
          created_at?: string
          created_by?: string | null
          id?: string
          inputs?: NonNullable<Json>
          recommendations?: NonNullable<Json>
          results?: NonNullable<Json>
          scenario?: string
        }
        Relationships: []
      }
      worker_credentials: {
        Row: {
          created_at: string
          credential_id: string | null
          document_path: string | null
          expires_on: string | null
          id: string
          issued_on: string | null
          issuer: string | null
          name: string
          notes: string | null
          status: string
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credential_id?: string | null
          document_path?: string | null
          expires_on?: string | null
          id?: string
          issued_on?: string | null
          issuer?: string | null
          name: string
          notes?: string | null
          status?: string
          updated_at?: string
          worker_id: string
        }
        Update: {
          created_at?: string
          credential_id?: string | null
          document_path?: string | null
          expires_on?: string | null
          id?: string
          issued_on?: string | null
          issuer?: string | null
          name?: string
          notes?: string | null
          status?: string
          updated_at?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "worker_credentials_credential_id_fkey"
            columns: ["credential_id"]
            isOneToOne: false
            referencedRelation: "credentials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "worker_credentials_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "worker_credentials_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "worker_credentials_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      worker_documents: {
        Row: {
          created_at: string
          doc_type: string
          file_name: string
          id: string
          is_sensitive: boolean
          mime_type: string | null
          size_bytes: number | null
          storage_path: string
          uploaded_by: string | null
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          doc_type: string
          file_name: string
          id?: string
          is_sensitive?: boolean
          mime_type?: string | null
          size_bytes?: number | null
          storage_path: string
          uploaded_by?: string | null
          worker_id: string
        }
        Update: {
          created_at?: string
          doc_type?: string
          file_name?: string
          id?: string
          is_sensitive?: boolean
          mime_type?: string | null
          size_bytes?: number | null
          storage_path?: string
          uploaded_by?: string | null
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "worker_documents_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "worker_documents_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "worker_documents_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      worker_profiles: {
        Row: {
          availability_json: NonNullable<Json>
          bio: string | null
          completion_score: number
          completion_updated_at: string | null
          created_at: string
          desired_pay_max: number | null
          desired_pay_min: number | null
          general_location: string | null
          languages: string[] | null
          preferred_industries: string[] | null
          preferred_job_types: string[] | null
          preferred_name: string | null
          rehire_eligible: boolean | null
          shift_preferences: string[] | null
          trade_specialties: string[] | null
          transportation_status: string | null
          travel_radius_miles: number | null
          updated_at: string
          worker_id: string
          years_experience: number | null
        }
        ComputedFields: never
        Insert: {
          availability_json?: NonNullable<Json>
          bio?: string | null
          completion_score?: number
          completion_updated_at?: string | null
          created_at?: string
          desired_pay_max?: number | null
          desired_pay_min?: number | null
          general_location?: string | null
          languages?: string[] | null
          preferred_industries?: string[] | null
          preferred_job_types?: string[] | null
          preferred_name?: string | null
          rehire_eligible?: boolean | null
          shift_preferences?: string[] | null
          trade_specialties?: string[] | null
          transportation_status?: string | null
          travel_radius_miles?: number | null
          updated_at?: string
          worker_id: string
          years_experience?: number | null
        }
        Update: {
          availability_json?: NonNullable<Json>
          bio?: string | null
          completion_score?: number
          completion_updated_at?: string | null
          created_at?: string
          desired_pay_max?: number | null
          desired_pay_min?: number | null
          general_location?: string | null
          languages?: string[] | null
          preferred_industries?: string[] | null
          preferred_job_types?: string[] | null
          preferred_name?: string | null
          rehire_eligible?: boolean | null
          shift_preferences?: string[] | null
          trade_specialties?: string[] | null
          transportation_status?: string | null
          travel_radius_miles?: number | null
          updated_at?: string
          worker_id?: string
          years_experience?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "worker_profiles_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: true
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "worker_profiles_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: true
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "worker_profiles_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: true
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      worker_references: {
        Row: {
          created_at: string
          email: string | null
          employer: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
          relationship: string | null
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          employer?: string | null
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          relationship?: string | null
          worker_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          employer?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          relationship?: string | null
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "worker_references_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "worker_references_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "worker_references_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      worker_skills: {
        Row: {
          created_at: string
          id: string
          proficiency: string | null
          skill_id: string
          worker_id: string
          years_experience: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          proficiency?: string | null
          skill_id: string
          worker_id: string
          years_experience?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          proficiency?: string | null
          skill_id?: string
          worker_id?: string
          years_experience?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "worker_skills_skill_id_fkey"
            columns: ["skill_id"]
            isOneToOne: false
            referencedRelation: "skills"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "worker_skills_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "worker_skills_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "worker_skills_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: false
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      worker_twins: {
        Row: {
          agency_id: string
          career_forecast: NonNullable<Json>
          career_health: number | null
          created_at: string
          current_capabilities: NonNullable<Json>
          future_potential: number | null
          growth_score: number | null
          id: string
          last_learned_at: string | null
          learning_progress: number | null
          model_version: string | null
          passport_id: string | null
          performance_trend: NonNullable<Json>
          risk_indicators: NonNullable<Json>
          updated_at: string
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          career_forecast?: NonNullable<Json>
          career_health?: number | null
          created_at?: string
          current_capabilities?: NonNullable<Json>
          future_potential?: number | null
          growth_score?: number | null
          id?: string
          last_learned_at?: string | null
          learning_progress?: number | null
          model_version?: string | null
          passport_id?: string | null
          performance_trend?: NonNullable<Json>
          risk_indicators?: NonNullable<Json>
          updated_at?: string
          worker_id: string
        }
        Update: {
          agency_id?: string
          career_forecast?: NonNullable<Json>
          career_health?: number | null
          created_at?: string
          current_capabilities?: NonNullable<Json>
          future_potential?: number | null
          growth_score?: number | null
          id?: string
          last_learned_at?: string | null
          learning_progress?: number | null
          model_version?: string | null
          passport_id?: string | null
          performance_trend?: NonNullable<Json>
          risk_indicators?: NonNullable<Json>
          updated_at?: string
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "worker_twins_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "worker_twins_passport_id_fkey"
            columns: ["passport_id"]
            isOneToOne: false
            referencedRelation: "workforce_passports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "worker_twins_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: true
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "worker_twins_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: true
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "worker_twins_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: true
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
      workers: {
        Row: {
          agency_id: string
          classification: string | null
          created_at: string
          email: string | null
          first_name: string
          id: string
          is_active: boolean
          last_name: string
          middle_name: string | null
          nccer_cert: boolean
          osha_cert: boolean
          phone: string | null
          trade: string | null
          user_id: string | null
          worker_code: string | null
        }
        ComputedFields: never
        Insert: {
          agency_id: string
          classification?: string | null
          created_at?: string
          email?: string | null
          first_name: string
          id?: string
          is_active?: boolean
          last_name: string
          middle_name?: string | null
          nccer_cert?: boolean
          osha_cert?: boolean
          phone?: string | null
          trade?: string | null
          user_id?: string | null
          worker_code?: string | null
        }
        Update: {
          agency_id?: string
          classification?: string | null
          created_at?: string
          email?: string | null
          first_name?: string
          id?: string
          is_active?: boolean
          last_name?: string
          middle_name?: string | null
          nccer_cert?: boolean
          osha_cert?: boolean
          phone?: string | null
          trade?: string | null
          user_id?: string | null
          worker_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "workers_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      workforce_passports: {
        Row: {
          accessibility_accommodations: string | null
          address_history: NonNullable<Json>
          availability_status: string
          avatar_url: string | null
          career_score: number
          completion_score: number
          compliance_score: number
          created_at: string
          date_of_birth: string | null
          govid_status: string
          id: string
          identity_verification_status: string
          languages: string[]
          legal_name: string | null
          military_status: string | null
          preferences: NonNullable<Json>
          preferred_name: string | null
          public_profile: boolean
          reputation_score: number
          right_to_work_status: string
          skill_score: number
          updated_at: string
          veteran_status: boolean | null
          worker_id: string
        }
        ComputedFields: never
        Insert: {
          accessibility_accommodations?: string | null
          address_history?: NonNullable<Json>
          availability_status?: string
          avatar_url?: string | null
          career_score?: number
          completion_score?: number
          compliance_score?: number
          created_at?: string
          date_of_birth?: string | null
          govid_status?: string
          id?: string
          identity_verification_status?: string
          languages?: string[]
          legal_name?: string | null
          military_status?: string | null
          preferences?: NonNullable<Json>
          preferred_name?: string | null
          public_profile?: boolean
          reputation_score?: number
          right_to_work_status?: string
          skill_score?: number
          updated_at?: string
          veteran_status?: boolean | null
          worker_id: string
        }
        Update: {
          accessibility_accommodations?: string | null
          address_history?: NonNullable<Json>
          availability_status?: string
          avatar_url?: string | null
          career_score?: number
          completion_score?: number
          compliance_score?: number
          created_at?: string
          date_of_birth?: string | null
          govid_status?: string
          id?: string
          identity_verification_status?: string
          languages?: string[]
          legal_name?: string | null
          military_status?: string | null
          preferences?: NonNullable<Json>
          preferred_name?: string | null
          public_profile?: boolean
          reputation_score?: number
          right_to_work_status?: string
          skill_score?: number
          updated_at?: string
          veteran_status?: boolean | null
          worker_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workforce_passports_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: true
            referencedRelation: "blind_candidate_view"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "workforce_passports_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: true
            referencedRelation: "worker_readiness"
            referencedColumns: ["worker_id"]
          },
          {
            foreignKeyName: "workforce_passports_worker_id_fkey"
            columns: ["worker_id"]
            isOneToOne: true
            referencedRelation: "workers"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      blind_candidate_view: {
        Row: {
          agency_id: string | null
          certificate_count: number | null
          completion_score: number | null
          desired_pay_max: number | null
          desired_pay_min: number | null
          general_location: string | null
          preferred_industries: string[] | null
          preferred_job_types: string[] | null
          shift_preferences: string[] | null
          skill_ids: string[] | null
          trade_specialties: string[] | null
          travel_radius_miles: number | null
          verified_credential_count: number | null
          worker_id: string | null
          years_experience: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "workers_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      ttos_calendar: {
        Row: {
          agency_id: string | null
          end_at: string | null
          entity_id: string | null
          entity_type: string | null
          id: string | null
          kind: string | null
          start_at: string | null
          title: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      ttos_timeline: {
        Row: {
          actor_id: string | null
          agency_id: string | null
          created_at: string | null
          entity_id: string | null
          entity_type: string | null
          id: string | null
          metadata: Json | null
          module: string | null
          name: string | null
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          agency_id?: string | null
          created_at?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string | null
          metadata?: Json | null
          module?: string | null
          name?: string | null
        }
        Update: {
          actor_id?: string | null
          agency_id?: string | null
          created_at?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string | null
          metadata?: Json | null
          module?: string | null
          name?: string | null
        }
        Relationships: []
      }
      worker_readiness: {
        Row: {
          agency_id: string | null
          cleared_for_assignment: boolean | null
          onboarding_stage:
            | Database["public"]["Enums"]["onboarding_stage"]
            | null
          worker_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "workers_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      act_tto_supervisor_link: {
        Args: {
          _action: string
          _actor_id: string
          _comment?: string
          _ip?: string
          _token_hash: string
          _user_agent?: string
        }
        Returns: Json
      }
      act_tto_worker_signoff: {
        Args: { _actor_id: string; _approve?: boolean; _token_hash: string }
        Returns: Json
      }
      check_rate_limit: {
        Args: { _key: string; _max_requests: number; _window_seconds: number }
        Returns: boolean
      }
      claim_tto_payroll_export: {
        Args: { _actor_id: string; _batch_id: string }
        Returns: Json
      }
      create_contracted_time_ticket: {
        Args: {
          _actual_end?: string
          _actual_start?: string
          _assignment_id: string
          _work_date: string
        }
        Returns: string
      }
      create_tto_assignment: {
        Args: {
          _contract_id: string
          _ends_on: string
          _starts_on: string
          _worker_id: string
        }
        Returns: string
      }
      create_tto_contract: {
        Args: {
          _agency_id: string
          _bill_rate: number
          _client_id: string
          _currency: string
          _ends_on: string
          _pay_rate: number
          _reference: string
          _site_id: string
          _starts_on: string
          _supervisor_id: string
          _work_details: string
        }
        Returns: string
      }
      decide_automation_action: {
        Args: { _approval_id: string; _approve: boolean; _reason?: string }
        Returns: Json
      }
      decide_contracted_time_ticket: {
        Args: {
          _actor_id: string
          _comment?: string
          _decision: string
          _ticket_id: string
        }
        Returns: string
      }
      download_worker_screening: {
        Args: {
          _expected_version: number
          _record_id: string
          _record_type: string
        }
        Returns: Json
      }
      finish_tto_worker_signoff_delivery: {
        Args: { _actor_id: string; _link_id: string; _sent: boolean }
        Returns: undefined
      }
      get_screening_document: {
        Args: { _record_id: string; _record_type: string }
        Returns: string
      }
      has_module_access: {
        Args: { _module: string; _user_id: string }
        Returns: boolean
      }
      issue_tto_worker_signoff: {
        Args: { _actor_id: string; _ticket_id: string; _token_hash: string }
        Returns: Json
      }
      log_screening_access: {
        Args: { _context?: string; _record_ids: string[]; _record_type: string }
        Returns: number
      }
      next_ticket_number: { Args: { _agency_id: string }; Returns: string }
      read_worker_screening: {
        Args: { _record_id?: string; _record_type: string }
        Returns: Json
      }
      rollback_automation: {
        Args: { _automation_id: string; _target_version: number }
        Returns: number
      }
      save_tto_payroll_review: {
        Args: {
          _actor_id: string
          _batch_id: string
          _deductions: Json
          _pay_date: string
          _period_type: string
          _snapshot: Json
          _totals: Json
        }
        Returns: Json
      }
      sign_screening_consent: { Args: { _consent_id: string }; Returns: string }
      sign_screening_consent_version: {
        Args: { _consent_id: string; _expected_version: number }
        Returns: string
      }
      tto_rollup_ticket: { Args: { _ticket_id: string }; Returns: undefined }
      woic_graph_communities: {
        Args: {
          _agency_id: string
          _limit?: number
          _max_depth?: number
          _relations?: string[]
        }
        Returns: {
          community_id: string
          community_label: string
          members: Json
          size: number
        }[]
      }
      woic_graph_influence: {
        Args: { _agency_id: string; _entity_type?: string; _limit?: number }
        Returns: {
          degree: number
          entity_type: string
          in_degree: number
          label: string
          node_id: string
          out_degree: number
          score: number
        }[]
      }
      woic_graph_neighbors: {
        Args: {
          _agency_id: string
          _as_of?: string
          _depth?: number
          _limit?: number
          _node_id: string
          _relations?: string[]
        }
        Returns: {
          depth: number
          entity_type: string
          label: string
          node_id: string
          via: string
          weight: number
        }[]
      }
      woic_graph_risk_propagation: {
        Args: {
          _agency_id: string
          _decay?: number
          _depth?: number
          _node_id: string
        }
        Returns: {
          depth: number
          entity_type: string
          label: string
          node_id: string
          risk: number
          via: string
        }[]
      }
      woic_graph_shortest_path: {
        Args: {
          _agency_id: string
          _from_id: string
          _max_depth?: number
          _to_id: string
        }
        Returns: {
          entity_type: string
          hop: number
          label: string
          node_id: string
          relation: string
        }[]
      }
      woic_graph_similar: {
        Args: {
          _agency_id: string
          _entity_type?: string
          _limit?: number
          _node_id: string
          _relations?: string[]
        }
        Returns: {
          entity_type: string
          label: string
          node_id: string
          shared: number
          shared_labels: string[]
          similarity: number
        }[]
      }
      woic_graph_subgraph: {
        Args: {
          _agency_id: string
          _as_of?: string
          _entity_types?: string[]
          _limit?: number
          _relations?: string[]
        }
        Returns: Json
      }
      woic_match_memory: {
        Args: {
          _agency_id: string
          _embedding: string
          _match_count?: number
          _scope?: string
        }
        Returns: {
          content: string
          id: string
          importance: number
          kind: string
          scope: string
          similarity: number
          title: string
        }[]
      }
    }
    Enums: {
      adverse_action_stage:
        | "pre_adverse_sent"
        | "waiting_period"
        | "final_adverse_sent"
        | "withdrawn"
      app_role:
        | "super_admin"
        | "agency_admin"
        | "dispatcher"
        | "payroll"
        | "viewer"
        | "client_user"
        | "worker_user"
        | "agency_owner"
        | "recruiter"
        | "account_manager"
        | "onboarding_specialist"
        | "compliance_specialist"
        | "scheduler"
        | "payroll_specialist"
        | "billing_specialist"
        | "client_hiring_manager"
        | "client_supervisor"
        | "candidate"
      application_status:
        | "new"
        | "screening"
        | "submitted"
        | "interview"
        | "offer"
        | "placed"
        | "rejected"
        | "withdrawn"
      cc_doc_category:
        | "contract"
        | "msa"
        | "sow"
        | "insurance"
        | "compliance"
        | "invoice"
        | "safety"
        | "training"
        | "other"
      cc_request_kind:
        | "additional_workers"
        | "replacement"
        | "schedule_change"
        | "payroll_question"
        | "billing_question"
        | "compliance_review"
        | "general"
      cc_request_status: "open" | "in_progress" | "resolved" | "closed"
      cc_thread_kind: "agency" | "worker" | "group"
      cc_user_role:
        | "corporate_admin"
        | "branch_manager"
        | "hiring_manager"
        | "project_manager"
        | "finance"
        | "read_only"
        | "custom"
      decision_type:
        | "advance"
        | "reject"
        | "hold"
        | "submit_to_client"
        | "client_accept"
        | "client_reject"
        | "offer_extend"
        | "offer_accept"
        | "offer_decline"
        | "placement"
      document_status: "draft" | "active" | "archived"
      job_order_status:
        | "draft"
        | "open"
        | "on_hold"
        | "filled"
        | "cancelled"
        | "closed"
      onboarding_scope:
        | "universal"
        | "agency"
        | "client"
        | "job"
        | "location"
        | "state"
        | "industry"
      onboarding_stage:
        | "sourced"
        | "applied"
        | "screening"
        | "interviewing"
        | "offered"
        | "documents"
        | "training"
        | "compliance"
        | "ready"
        | "placed"
        | "on_hold"
        | "rejected"
      pdf_type:
        | "draft"
        | "agency_copy"
        | "client_copy"
        | "worker_copy"
        | "rejected_copy"
        | "corrected_copy"
      screening_status:
        | "pending"
        | "invited"
        | "in_progress"
        | "completed"
        | "cancelled"
        | "error"
      signer_type: "client" | "agency" | "worker"
      ticket_status:
        | "draft"
        | "sent"
        | "viewed"
        | "signed"
        | "rejected"
        | "corrected"
        | "closed"
      ticket_type: "daily" | "weekly"
      training_enrollment_status:
        | "enrolled"
        | "in_progress"
        | "completed"
        | "expired"
        | "revoked"
      training_lesson_type: "video" | "reading" | "quiz"
      tto_punch_kind: "clock_in" | "clock_out" | "break_start" | "break_end"
      tto_punch_source:
        | "mobile"
        | "portal"
        | "qr"
        | "nfc"
        | "supervisor"
        | "system"
      tto_ticket_status:
        | "open"
        | "in_progress"
        | "submitted"
        | "approved"
        | "rejected"
        | "corrected"
        | "payroll_ready"
        | "billing_ready"
        | "closed"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      adverse_action_stage: [
        "pre_adverse_sent",
        "waiting_period",
        "final_adverse_sent",
        "withdrawn",
      ],
      app_role: [
        "super_admin",
        "agency_admin",
        "dispatcher",
        "payroll",
        "viewer",
        "client_user",
        "worker_user",
        "agency_owner",
        "recruiter",
        "account_manager",
        "onboarding_specialist",
        "compliance_specialist",
        "scheduler",
        "payroll_specialist",
        "billing_specialist",
        "client_hiring_manager",
        "client_supervisor",
        "candidate",
      ],
      application_status: [
        "new",
        "screening",
        "submitted",
        "interview",
        "offer",
        "placed",
        "rejected",
        "withdrawn",
      ],
      cc_doc_category: [
        "contract",
        "msa",
        "sow",
        "insurance",
        "compliance",
        "invoice",
        "safety",
        "training",
        "other",
      ],
      cc_request_kind: [
        "additional_workers",
        "replacement",
        "schedule_change",
        "payroll_question",
        "billing_question",
        "compliance_review",
        "general",
      ],
      cc_request_status: ["open", "in_progress", "resolved", "closed"],
      cc_thread_kind: ["agency", "worker", "group"],
      cc_user_role: [
        "corporate_admin",
        "branch_manager",
        "hiring_manager",
        "project_manager",
        "finance",
        "read_only",
        "custom",
      ],
      decision_type: [
        "advance",
        "reject",
        "hold",
        "submit_to_client",
        "client_accept",
        "client_reject",
        "offer_extend",
        "offer_accept",
        "offer_decline",
        "placement",
      ],
      document_status: ["draft", "active", "archived"],
      job_order_status: [
        "draft",
        "open",
        "on_hold",
        "filled",
        "cancelled",
        "closed",
      ],
      onboarding_scope: [
        "universal",
        "agency",
        "client",
        "job",
        "location",
        "state",
        "industry",
      ],
      onboarding_stage: [
        "sourced",
        "applied",
        "screening",
        "interviewing",
        "offered",
        "documents",
        "training",
        "compliance",
        "ready",
        "placed",
        "on_hold",
        "rejected",
      ],
      pdf_type: [
        "draft",
        "agency_copy",
        "client_copy",
        "worker_copy",
        "rejected_copy",
        "corrected_copy",
      ],
      screening_status: [
        "pending",
        "invited",
        "in_progress",
        "completed",
        "cancelled",
        "error",
      ],
      signer_type: ["client", "agency", "worker"],
      ticket_status: [
        "draft",
        "sent",
        "viewed",
        "signed",
        "rejected",
        "corrected",
        "closed",
      ],
      ticket_type: ["daily", "weekly"],
      training_enrollment_status: [
        "enrolled",
        "in_progress",
        "completed",
        "expired",
        "revoked",
      ],
      training_lesson_type: ["video", "reading", "quiz"],
      tto_punch_kind: ["clock_in", "clock_out", "break_start", "break_end"],
      tto_punch_source: [
        "mobile",
        "portal",
        "qr",
        "nfc",
        "supervisor",
        "system",
      ],
      tto_ticket_status: [
        "open",
        "in_progress",
        "submitted",
        "approved",
        "rejected",
        "corrected",
        "payroll_ready",
        "billing_ready",
        "closed",
      ],
    },
  },
} as const
