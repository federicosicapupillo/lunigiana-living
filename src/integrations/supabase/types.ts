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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      ai_visibility_checks: {
        Row: {
          category: string
          cited_url: string | null
          competitors: string[]
          created_at: string
          created_by: string | null
          furia_position: number | null
          id: string
          notes: string | null
          platform: string
          prompt_key: string
          prompt_text: string
          result_status: string
          run_date: string
          score: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          cited_url?: string | null
          competitors?: string[]
          created_at?: string
          created_by?: string | null
          furia_position?: number | null
          id?: string
          notes?: string | null
          platform: string
          prompt_key: string
          prompt_text: string
          result_status: string
          run_date?: string
          score: number
          updated_at?: string
        }
        Update: {
          category?: string
          cited_url?: string | null
          competitors?: string[]
          created_at?: string
          created_by?: string | null
          furia_position?: number | null
          id?: string
          notes?: string | null
          platform?: string
          prompt_key?: string
          prompt_text?: string
          result_status?: string
          run_date?: string
          score?: number
          updated_at?: string
        }
        Relationships: []
      }
      google_rank_snapshots: {
        Row: {
          created_at: string
          id: string
          period_end: string
          report: NonNullable<Json>
          site_url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          period_end: string
          report: NonNullable<Json>
          site_url: string
        }
        Update: {
          created_at?: string
          id?: string
          period_end?: string
          report?: NonNullable<Json>
          site_url?: string
        }
        Relationships: []
      }
      idealista_publish_logs: {
        Row: {
          created_at: string
          created_by: string | null
          error_message: string | null
          external_id: string | null
          external_url: string | null
          id: string
          image_ids: string[]
          outcome: string
          payload: NonNullable<Json>
          property_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          error_message?: string | null
          external_id?: string | null
          external_url?: string | null
          id?: string
          image_ids?: string[]
          outcome?: string
          payload: NonNullable<Json>
          property_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          error_message?: string | null
          external_id?: string | null
          external_url?: string | null
          id?: string
          image_ids?: string[]
          outcome?: string
          payload?: NonNullable<Json>
          property_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "idealista_publish_logs_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          appointment_at: string | null
          budget_range: string | null
          contacted_at: string | null
          created_at: string
          details: Json | null
          email: string
          full_name: string
          id: string
          message: string | null
          outcome: string | null
          phone: string
          preferred_area: string | null
          privacy_accepted: boolean
          property_id: string | null
          property_type: string | null
          source: string | null
          source_page: string | null
          status: Database["public"]["Enums"]["lead_status"]
          updated_at: string
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_at?: string | null
          budget_range?: string | null
          contacted_at?: string | null
          created_at?: string
          details?: Json | null
          email: string
          full_name: string
          id?: string
          message?: string | null
          outcome?: string | null
          phone: string
          preferred_area?: string | null
          privacy_accepted?: boolean
          property_id?: string | null
          property_type?: string | null
          source?: string | null
          source_page?: string | null
          status?: Database["public"]["Enums"]["lead_status"]
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          appointment_at?: string | null
          budget_range?: string | null
          contacted_at?: string | null
          created_at?: string
          details?: Json | null
          email?: string
          full_name?: string
          id?: string
          message?: string | null
          outcome?: string | null
          phone?: string
          preferred_area?: string | null
          privacy_accepted?: boolean
          property_id?: string | null
          property_type?: string | null
          source?: string | null
          source_page?: string | null
          status?: Database["public"]["Enums"]["lead_status"]
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      properties: {
        Row: {
          address: string | null
          ai_audio_transcript: string | null
          ai_generated_at: string | null
          ai_generation_notes: Json | null
          ai_input_type: string | null
          archived_at: string | null
          area_zone: string | null
          balcony: boolean
          bathrooms: number | null
          bedrooms: number | null
          cellar: boolean
          commercial_highlights: string[]
          condition: string | null
          contract_type: string | null
          country: string | null
          created_at: string
          created_by: string | null
          created_with_ai: boolean
          deleted_at: string | null
          elevator: boolean
          energy_class: string | null
          energy_performance_index_status: string | null
          energy_performance_index_value: number | null
          featured: boolean
          featured_at: string | null
          floors: number | null
          furnished: boolean
          garage: boolean
          garden: boolean
          historic_property: boolean
          homepage_order: number | null
          id: string
          idealista_external_id: string | null
          idealista_last_error: string | null
          idealista_last_sync_at: string | null
          idealista_status: string
          idealista_url: string | null
          internal_notes: string | null
          latitude: number | null
          locality: string | null
          location_description_en: string | null
          longitude: number | null
          municipality: string | null
          occasione_settings: NonNullable<Json>
          panoramic_view: boolean
          postal_code: string | null
          price: number | null
          price_on_request: boolean
          property_type: string | null
          province: string | null
          published_at: string | null
          reference_code: string | null
          region: string | null
          short_notes: string | null
          show_full_address: boolean
          size_sqm: number | null
          slug: string | null
          status: Database["public"]["Enums"]["property_status"]
          status_note: string | null
          status_updated_at: string | null
          subtitle_en: string | null
          summary_en: string | null
          suspended_at: string | null
          terrace: boolean
          title: string
          title_en: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          ai_audio_transcript?: string | null
          ai_generated_at?: string | null
          ai_generation_notes?: Json | null
          ai_input_type?: string | null
          archived_at?: string | null
          area_zone?: string | null
          balcony?: boolean
          bathrooms?: number | null
          bedrooms?: number | null
          cellar?: boolean
          commercial_highlights?: string[]
          condition?: string | null
          contract_type?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          created_with_ai?: boolean
          deleted_at?: string | null
          elevator?: boolean
          energy_class?: string | null
          energy_performance_index_status?: string | null
          energy_performance_index_value?: number | null
          featured?: boolean
          featured_at?: string | null
          floors?: number | null
          furnished?: boolean
          garage?: boolean
          garden?: boolean
          historic_property?: boolean
          homepage_order?: number | null
          id?: string
          idealista_external_id?: string | null
          idealista_last_error?: string | null
          idealista_last_sync_at?: string | null
          idealista_status?: string
          idealista_url?: string | null
          internal_notes?: string | null
          latitude?: number | null
          locality?: string | null
          location_description_en?: string | null
          longitude?: number | null
          municipality?: string | null
          occasione_settings?: NonNullable<Json>
          panoramic_view?: boolean
          postal_code?: string | null
          price?: number | null
          price_on_request?: boolean
          property_type?: string | null
          province?: string | null
          published_at?: string | null
          reference_code?: string | null
          region?: string | null
          short_notes?: string | null
          show_full_address?: boolean
          size_sqm?: number | null
          slug?: string | null
          status?: Database["public"]["Enums"]["property_status"]
          status_note?: string | null
          status_updated_at?: string | null
          subtitle_en?: string | null
          summary_en?: string | null
          suspended_at?: string | null
          terrace?: boolean
          title?: string
          title_en?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          ai_audio_transcript?: string | null
          ai_generated_at?: string | null
          ai_generation_notes?: Json | null
          ai_input_type?: string | null
          archived_at?: string | null
          area_zone?: string | null
          balcony?: boolean
          bathrooms?: number | null
          bedrooms?: number | null
          cellar?: boolean
          commercial_highlights?: string[]
          condition?: string | null
          contract_type?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          created_with_ai?: boolean
          deleted_at?: string | null
          elevator?: boolean
          energy_class?: string | null
          energy_performance_index_status?: string | null
          energy_performance_index_value?: number | null
          featured?: boolean
          featured_at?: string | null
          floors?: number | null
          furnished?: boolean
          garage?: boolean
          garden?: boolean
          historic_property?: boolean
          homepage_order?: number | null
          id?: string
          idealista_external_id?: string | null
          idealista_last_error?: string | null
          idealista_last_sync_at?: string | null
          idealista_status?: string
          idealista_url?: string | null
          internal_notes?: string | null
          latitude?: number | null
          locality?: string | null
          location_description_en?: string | null
          longitude?: number | null
          municipality?: string | null
          occasione_settings?: NonNullable<Json>
          panoramic_view?: boolean
          postal_code?: string | null
          price?: number | null
          price_on_request?: boolean
          property_type?: string | null
          province?: string | null
          published_at?: string | null
          reference_code?: string | null
          region?: string | null
          short_notes?: string | null
          show_full_address?: boolean
          size_sqm?: number | null
          slug?: string | null
          status?: Database["public"]["Enums"]["property_status"]
          status_note?: string | null
          status_updated_at?: string | null
          subtitle_en?: string | null
          summary_en?: string | null
          suspended_at?: string | null
          terrace?: boolean
          title?: string
          title_en?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      property_descriptions: {
        Row: {
          description_en: string | null
          edited_description: string | null
          generated_at: string | null
          generated_description: string | null
          id: string
          language: string
          length_preference: string | null
          property_id: string
          seo_focus: string | null
          tone_of_voice: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          description_en?: string | null
          edited_description?: string | null
          generated_at?: string | null
          generated_description?: string | null
          id?: string
          language?: string
          length_preference?: string | null
          property_id: string
          seo_focus?: string | null
          tone_of_voice?: string | null
          updated_at?: string
        }
        Update: {
          description_en?: string | null
          edited_description?: string | null
          generated_at?: string | null
          generated_description?: string | null
          id?: string
          language?: string
          length_preference?: string | null
          property_id?: string
          seo_focus?: string | null
          tone_of_voice?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_descriptions_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: true
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      property_features: {
        Row: {
          created_at: string
          feature_name: string
          feature_value: string | null
          id: string
          property_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          feature_name: string
          feature_value?: string | null
          id?: string
          property_id: string
        }
        Update: {
          created_at?: string
          feature_name?: string
          feature_value?: string | null
          id?: string
          property_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_features_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      property_images: {
        Row: {
          alt_text: string | null
          created_at: string
          desired_lighting: string | null
          enhanced_image_url: string | null
          enhanced_storage_path: string | null
          enhancement_created_at: string | null
          enhancement_error: string | null
          enhancement_status: string
          id: string
          idealista_included: boolean
          image_url: string
          import_status: string | null
          imported_source_url: string | null
          intervention_level: string | null
          is_cover: boolean
          is_imported: boolean
          original_image_url: string | null
          photo_category: string | null
          photo_type: string | null
          preserve_structure: boolean
          property_id: string
          published_image_url: string | null
          render_created_at: string | null
          render_error: string | null
          render_goal: string | null
          render_notes: string | null
          render_publish_mode: string
          render_status: string
          render_style: string | null
          rendered_image_url: string | null
          rendered_storage_path: string | null
          room_condition: string | null
          sort_order: number
          storage_path: string
          use_enhanced: boolean
          use_rendered: boolean
          visual_target: string | null
        }
        ComputedFields: never
        Insert: {
          alt_text?: string | null
          created_at?: string
          desired_lighting?: string | null
          enhanced_image_url?: string | null
          enhanced_storage_path?: string | null
          enhancement_created_at?: string | null
          enhancement_error?: string | null
          enhancement_status?: string
          id?: string
          idealista_included?: boolean
          image_url: string
          import_status?: string | null
          imported_source_url?: string | null
          intervention_level?: string | null
          is_cover?: boolean
          is_imported?: boolean
          original_image_url?: string | null
          photo_category?: string | null
          photo_type?: string | null
          preserve_structure?: boolean
          property_id: string
          published_image_url?: string | null
          render_created_at?: string | null
          render_error?: string | null
          render_goal?: string | null
          render_notes?: string | null
          render_publish_mode?: string
          render_status?: string
          render_style?: string | null
          rendered_image_url?: string | null
          rendered_storage_path?: string | null
          room_condition?: string | null
          sort_order?: number
          storage_path: string
          use_enhanced?: boolean
          use_rendered?: boolean
          visual_target?: string | null
        }
        Update: {
          alt_text?: string | null
          created_at?: string
          desired_lighting?: string | null
          enhanced_image_url?: string | null
          enhanced_storage_path?: string | null
          enhancement_created_at?: string | null
          enhancement_error?: string | null
          enhancement_status?: string
          id?: string
          idealista_included?: boolean
          image_url?: string
          import_status?: string | null
          imported_source_url?: string | null
          intervention_level?: string | null
          is_cover?: boolean
          is_imported?: boolean
          original_image_url?: string | null
          photo_category?: string | null
          photo_type?: string | null
          preserve_structure?: boolean
          property_id?: string
          published_image_url?: string | null
          render_created_at?: string | null
          render_error?: string | null
          render_goal?: string | null
          render_notes?: string | null
          render_publish_mode?: string
          render_status?: string
          render_style?: string | null
          rendered_image_url?: string | null
          rendered_storage_path?: string | null
          room_condition?: string | null
          sort_order?: number
          storage_path?: string
          use_enhanced?: boolean
          use_rendered?: boolean
          visual_target?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "property_images_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      site_events: {
        Row: {
          created_at: string
          event_name: string
          id: string
          language: string | null
          lead_id: string | null
          page_path: string
          payload: NonNullable<Json>
          property_code: string | null
          property_id: string | null
          session_id: string
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_name: string
          id?: string
          language?: string | null
          lead_id?: string | null
          page_path: string
          payload?: NonNullable<Json>
          property_code?: string | null
          property_id?: string | null
          session_id: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          created_at?: string
          event_name?: string
          id?: string
          language?: string | null
          lead_id?: string | null
          page_path?: string
          payload?: NonNullable<Json>
          property_code?: string | null
          property_id?: string | null
          session_id?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "site_events_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          updated_by: string | null
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          updated_by?: string | null
          value: string
        }
        Update: {
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: string
        }
        Relationships: []
      }
      translation_cache: {
        Row: {
          created_at: string
          source_hash: string
          source_text: string
          target_lang: string
          translated_text: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          source_hash: string
          source_text: string
          target_lang: string
          translated_text: string
        }
        Update: {
          created_at?: string
          source_hash?: string
          source_text?: string
          target_lang?: string
          translated_text?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      jarvis_internal_key: { Args: Record<PropertyKey, never>; Returns: string }
    }
    Enums: {
      app_role: "admin" | "editor"
      lead_status: "new" | "contacted" | "in_progress" | "closed"
      property_status:
        | "draft"
        | "ready"
        | "published"
        | "suspended"
        | "sold"
        | "rented"
        | "archived"
        | "deleted"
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
      app_role: ["admin", "editor"],
      lead_status: ["new", "contacted", "in_progress", "closed"],
      property_status: [
        "draft",
        "ready",
        "published",
        "suspended",
        "sold",
        "rented",
        "archived",
        "deleted",
      ],
    },
  },
} as const
