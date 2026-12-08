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
      bookings: {
        Row: {
          amount_paid: number | null
          booking_number: string | null
          created_at: string
          customer_id: string
          departure_date: string | null
          destination: string | null
          id: string
          notes: string | null
          owner_id: string
          profit: number | null
          return_date: string | null
          status: Database["public"]["Enums"]["booking_trip_status"]
          title: string | null
          total_price: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number | null
          booking_number?: string | null
          created_at?: string
          customer_id: string
          departure_date?: string | null
          destination?: string | null
          id?: string
          notes?: string | null
          owner_id?: string
          profit?: number | null
          return_date?: string | null
          status?: Database["public"]["Enums"]["booking_trip_status"]
          title?: string | null
          total_price?: number | null
          updated_at?: string
        }
        Update: {
          amount_paid?: number | null
          booking_number?: string | null
          created_at?: string
          customer_id?: string
          departure_date?: string | null
          destination?: string | null
          id?: string
          notes?: string | null
          owner_id?: string
          profit?: number | null
          return_date?: string | null
          status?: Database["public"]["Enums"]["booking_trip_status"]
          title?: string | null
          total_price?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      car_rentals: {
        Row: {
          booking_id: string | null
          booking_status: Database["public"]["Enums"]["booking_status"] | null
          car_type: string | null
          company_name: string | null
          created_at: string
          customer_id: string
          id: string
          notes: string | null
          owner_id: string
          pickup_datetime: string | null
          pickup_location: string | null
          return_datetime: string | null
          return_location: string | null
        }
        ComputedFields: never
        Insert: {
          booking_id?: string | null
          booking_status?: Database["public"]["Enums"]["booking_status"] | null
          car_type?: string | null
          company_name?: string | null
          created_at?: string
          customer_id: string
          id?: string
          notes?: string | null
          owner_id?: string
          pickup_datetime?: string | null
          pickup_location?: string | null
          return_datetime?: string | null
          return_location?: string | null
        }
        Update: {
          booking_id?: string | null
          booking_status?: Database["public"]["Enums"]["booking_status"] | null
          car_type?: string | null
          company_name?: string | null
          created_at?: string
          customer_id?: string
          id?: string
          notes?: string | null
          owner_id?: string
          pickup_datetime?: string | null
          pickup_location?: string | null
          return_datetime?: string | null
          return_location?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "car_rentals_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      companion_travelers: {
        Row: {
          created_at: string
          customer_id: string
          date_of_birth: string | null
          full_name: string
          id: string
          nationality: string | null
          notes: string | null
          owner_id: string
          passport_expiry: string | null
          passport_number: string | null
          relation: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          date_of_birth?: string | null
          full_name: string
          id?: string
          nationality?: string | null
          notes?: string | null
          owner_id?: string
          passport_expiry?: string | null
          passport_number?: string | null
          relation?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_id?: string
          date_of_birth?: string | null
          full_name?: string
          id?: string
          nationality?: string | null
          notes?: string | null
          owner_id?: string
          passport_expiry?: string | null
          passport_number?: string | null
          relation?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      conversations: {
        Row: {
          content: string
          created_at: string
          customer_id: string
          id: string
          owner_id: string
          source: Database["public"]["Enums"]["conversation_source"]
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          customer_id: string
          id?: string
          owner_id?: string
          source?: Database["public"]["Enums"]["conversation_source"]
        }
        Update: {
          content?: string
          created_at?: string
          customer_id?: string
          id?: string
          owner_id?: string
          source?: Database["public"]["Enums"]["conversation_source"]
        }
        Relationships: [
          {
            foreignKeyName: "conversations_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          address: string | null
          amount_paid: number | null
          created_at: string
          date_of_birth: string | null
          destination: string | null
          email: string | null
          id: string
          id_number: string | null
          last_contact_at: string | null
          name: string
          notes: string | null
          owner_id: string
          payment_status: string | null
          phone: string | null
          pnr: string | null
          status: string | null
          total_price: number | null
          travel_end_date: string | null
          travel_start_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          amount_paid?: number | null
          created_at?: string
          date_of_birth?: string | null
          destination?: string | null
          email?: string | null
          id?: string
          id_number?: string | null
          last_contact_at?: string | null
          name: string
          notes?: string | null
          owner_id?: string
          payment_status?: string | null
          phone?: string | null
          pnr?: string | null
          status?: string | null
          total_price?: number | null
          travel_end_date?: string | null
          travel_start_date?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          amount_paid?: number | null
          created_at?: string
          date_of_birth?: string | null
          destination?: string | null
          email?: string | null
          id?: string
          id_number?: string | null
          last_contact_at?: string | null
          name?: string
          notes?: string | null
          owner_id?: string
          payment_status?: string | null
          phone?: string | null
          pnr?: string | null
          status?: string | null
          total_price?: number | null
          travel_end_date?: string | null
          travel_start_date?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      deals: {
        Row: {
          active: boolean | null
          airline: string | null
          country: string | null
          created_at: string
          currency: string | null
          destination: string
          end_date: string | null
          external_url: string | null
          featured: boolean | null
          gallery: Json | null
          hotel: string | null
          id: string
          image_url: string | null
          last_synced_at: string | null
          nights: number | null
          price_from: number | null
          quote_url: string | null
          slug: string | null
          sort_order: number | null
          start_date: string | null
          tags: string[] | null
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          airline?: string | null
          country?: string | null
          created_at?: string
          currency?: string | null
          destination: string
          end_date?: string | null
          external_url?: string | null
          featured?: boolean | null
          gallery?: Json | null
          hotel?: string | null
          id?: string
          image_url?: string | null
          last_synced_at?: string | null
          nights?: number | null
          price_from?: number | null
          quote_url?: string | null
          slug?: string | null
          sort_order?: number | null
          start_date?: string | null
          tags?: string[] | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean | null
          airline?: string | null
          country?: string | null
          created_at?: string
          currency?: string | null
          destination?: string
          end_date?: string | null
          external_url?: string | null
          featured?: boolean | null
          gallery?: Json | null
          hotel?: string | null
          id?: string
          image_url?: string | null
          last_synced_at?: string | null
          nights?: number | null
          price_from?: number | null
          quote_url?: string | null
          slug?: string | null
          sort_order?: number | null
          start_date?: string | null
          tags?: string[] | null
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      documents: {
        Row: {
          category: Database["public"]["Enums"]["document_category"] | null
          customer_id: string
          file_name: string
          file_type: string | null
          file_url: string
          id: string
          owner_id: string
          uploaded_at: string
        }
        ComputedFields: never
        Insert: {
          category?: Database["public"]["Enums"]["document_category"] | null
          customer_id: string
          file_name: string
          file_type?: string | null
          file_url: string
          id?: string
          owner_id?: string
          uploaded_at?: string
        }
        Update: {
          category?: Database["public"]["Enums"]["document_category"] | null
          customer_id?: string
          file_name?: string
          file_type?: string | null
          file_url?: string
          id?: string
          owner_id?: string
          uploaded_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "documents_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      email_ingest_log: {
        Row: {
          created_at: string
          error: string | null
          extracted_data: Json | null
          from_email: string | null
          gmail_message_id: string
          id: string
          matched_customer_id: string | null
          matched_flight_ids: string[] | null
          owner_id: string
          passenger_names: string[] | null
          pnr: string | null
          received_at: string | null
          status: string
          subject: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          extracted_data?: Json | null
          from_email?: string | null
          gmail_message_id: string
          id?: string
          matched_customer_id?: string | null
          matched_flight_ids?: string[] | null
          owner_id?: string
          passenger_names?: string[] | null
          pnr?: string | null
          received_at?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          error?: string | null
          extracted_data?: Json | null
          from_email?: string | null
          gmail_message_id?: string
          id?: string
          matched_customer_id?: string | null
          matched_flight_ids?: string[] | null
          owner_id?: string
          passenger_names?: string[] | null
          pnr?: string | null
          received_at?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      email_ingest_state: {
        Row: {
          created_at: string
          id: string
          last_history_id: string | null
          last_synced_at: string | null
          owner_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_history_id?: string | null
          last_synced_at?: string | null
          owner_id?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          last_history_id?: string | null
          last_synced_at?: string | null
          owner_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      flights: {
        Row: {
          airline: string | null
          arrival_airport: string | null
          arrival_datetime: string | null
          booking_id: string | null
          check_in_status: Database["public"]["Enums"]["check_status"] | null
          created_at: string
          customer_id: string
          departure_airport: string | null
          departure_datetime: string | null
          flight_number: string | null
          id: string
          insurance_status: Database["public"]["Enums"]["check_status"] | null
          notes: string | null
          owner_id: string
          pnr: string | null
          source: string | null
          source_email_id: string | null
          ticket_status: Database["public"]["Enums"]["check_status"] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          airline?: string | null
          arrival_airport?: string | null
          arrival_datetime?: string | null
          booking_id?: string | null
          check_in_status?: Database["public"]["Enums"]["check_status"] | null
          created_at?: string
          customer_id: string
          departure_airport?: string | null
          departure_datetime?: string | null
          flight_number?: string | null
          id?: string
          insurance_status?: Database["public"]["Enums"]["check_status"] | null
          notes?: string | null
          owner_id?: string
          pnr?: string | null
          source?: string | null
          source_email_id?: string | null
          ticket_status?: Database["public"]["Enums"]["check_status"] | null
          updated_at?: string
        }
        Update: {
          airline?: string | null
          arrival_airport?: string | null
          arrival_datetime?: string | null
          booking_id?: string | null
          check_in_status?: Database["public"]["Enums"]["check_status"] | null
          created_at?: string
          customer_id?: string
          departure_airport?: string | null
          departure_datetime?: string | null
          flight_number?: string | null
          id?: string
          insurance_status?: Database["public"]["Enums"]["check_status"] | null
          notes?: string | null
          owner_id?: string
          pnr?: string | null
          source?: string | null
          source_email_id?: string | null
          ticket_status?: Database["public"]["Enums"]["check_status"] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "flights_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      frequent_flyer_programs: {
        Row: {
          airline: string
          created_at: string
          customer_id: string
          id: string
          member_number: string | null
          notes: string | null
          owner_id: string
          program_name: string | null
          tier: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          airline: string
          created_at?: string
          customer_id: string
          id?: string
          member_number?: string | null
          notes?: string | null
          owner_id?: string
          program_name?: string | null
          tier?: string | null
          updated_at?: string
        }
        Update: {
          airline?: string
          created_at?: string
          customer_id?: string
          id?: string
          member_number?: string | null
          notes?: string | null
          owner_id?: string
          program_name?: string | null
          tier?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      hotels: {
        Row: {
          booking_id: string | null
          booking_status: Database["public"]["Enums"]["booking_status"] | null
          check_in_date: string | null
          check_out_date: string | null
          city: string | null
          created_at: string
          customer_id: string
          hotel_name: string | null
          id: string
          notes: string | null
          number_of_guests: number | null
          owner_id: string
          room_type: string | null
        }
        ComputedFields: never
        Insert: {
          booking_id?: string | null
          booking_status?: Database["public"]["Enums"]["booking_status"] | null
          check_in_date?: string | null
          check_out_date?: string | null
          city?: string | null
          created_at?: string
          customer_id: string
          hotel_name?: string | null
          id?: string
          notes?: string | null
          number_of_guests?: number | null
          owner_id?: string
          room_type?: string | null
        }
        Update: {
          booking_id?: string | null
          booking_status?: Database["public"]["Enums"]["booking_status"] | null
          check_in_date?: string | null
          check_out_date?: string | null
          city?: string | null
          created_at?: string
          customer_id?: string
          hotel_name?: string | null
          id?: string
          notes?: string | null
          number_of_guests?: number | null
          owner_id?: string
          room_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hotels_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      landing_leads: {
        Row: {
          created_at: string
          destination: string | null
          email: string | null
          id: string
          message: string | null
          name: string
          number_of_travelers: number | null
          phone: string | null
          source: string | null
          status: string | null
          travel_end_date: string | null
          travel_start_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          destination?: string | null
          email?: string | null
          id?: string
          message?: string | null
          name: string
          number_of_travelers?: number | null
          phone?: string | null
          source?: string | null
          status?: string | null
          travel_end_date?: string | null
          travel_start_date?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          destination?: string | null
          email?: string | null
          id?: string
          message?: string | null
          name?: string
          number_of_travelers?: number | null
          phone?: string | null
          source?: string | null
          status?: string | null
          travel_end_date?: string | null
          travel_start_date?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      passports: {
        Row: {
          created_at: string
          customer_id: string
          date_of_birth: string | null
          expiry_date: string | null
          first_name: string | null
          id: string
          image_url: string | null
          issue_date: string | null
          issuing_country: string | null
          last_name: string | null
          nationality: string | null
          owner_id: string
          passport_number: string | null
          place_of_birth: string | null
          raw_extracted: Json | null
          sex: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          date_of_birth?: string | null
          expiry_date?: string | null
          first_name?: string | null
          id?: string
          image_url?: string | null
          issue_date?: string | null
          issuing_country?: string | null
          last_name?: string | null
          nationality?: string | null
          owner_id?: string
          passport_number?: string | null
          place_of_birth?: string | null
          raw_extracted?: Json | null
          sex?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_id?: string
          date_of_birth?: string | null
          expiry_date?: string | null
          first_name?: string | null
          id?: string
          image_url?: string | null
          issue_date?: string | null
          issuing_country?: string | null
          last_name?: string | null
          nationality?: string | null
          owner_id?: string
          passport_number?: string | null
          place_of_birth?: string | null
          raw_extracted?: Json | null
          sex?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          booking_id: string | null
          created_at: string
          customer_id: string
          id: string
          method: Database["public"]["Enums"]["payment_method"] | null
          notes: string | null
          owner_id: string
          payment_date: string
          payment_type: Database["public"]["Enums"]["payment_type"] | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          booking_id?: string | null
          created_at?: string
          customer_id: string
          id?: string
          method?: Database["public"]["Enums"]["payment_method"] | null
          notes?: string | null
          owner_id?: string
          payment_date?: string
          payment_type?: Database["public"]["Enums"]["payment_type"] | null
        }
        Update: {
          amount?: number
          booking_id?: string | null
          created_at?: string
          customer_id?: string
          id?: string
          method?: Database["public"]["Enums"]["payment_method"] | null
          notes?: string | null
          owner_id?: string
          payment_date?: string
          payment_type?: Database["public"]["Enums"]["payment_type"] | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          created_at: string
          customer_id: string | null
          description: string | null
          due_date: string | null
          id: string
          owner_id: string
          priority: Database["public"]["Enums"]["task_priority"] | null
          status: Database["public"]["Enums"]["task_status"] | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          owner_id?: string
          priority?: Database["public"]["Enums"]["task_priority"] | null
          status?: Database["public"]["Enums"]["task_status"] | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_id?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          owner_id?: string
          priority?: Database["public"]["Enums"]["task_priority"] | null
          status?: Database["public"]["Enums"]["task_status"] | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_bot_state: {
        Row: {
          id: number
          update_offset: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id: number
          update_offset?: number
          updated_at?: string
        }
        Update: {
          id?: number
          update_offset?: number
          updated_at?: string
        }
        Relationships: []
      }
      telegram_chat_links: {
        Row: {
          chat_id: number
          created_at: string
          first_name: string | null
          id: string
          owner_id: string
          paired_at: string | null
          pairing_code: string | null
          username: string | null
        }
        ComputedFields: never
        Insert: {
          chat_id: number
          created_at?: string
          first_name?: string | null
          id?: string
          owner_id: string
          paired_at?: string | null
          pairing_code?: string | null
          username?: string | null
        }
        Update: {
          chat_id?: number
          created_at?: string
          first_name?: string | null
          id?: string
          owner_id?: string
          paired_at?: string | null
          pairing_code?: string | null
          username?: string | null
        }
        Relationships: []
      }
      telegram_messages: {
        Row: {
          ai_response: Json | null
          chat_id: number
          created_at: string
          error: string | null
          owner_id: string | null
          raw_update: NonNullable<Json>
          reply_text: string | null
          status: string
          text: string | null
          update_id: number
        }
        ComputedFields: never
        Insert: {
          ai_response?: Json | null
          chat_id: number
          created_at?: string
          error?: string | null
          owner_id?: string | null
          raw_update: NonNullable<Json>
          reply_text?: string | null
          status?: string
          text?: string | null
          update_id: number
        }
        Update: {
          ai_response?: Json | null
          chat_id?: number
          created_at?: string
          error?: string | null
          owner_id?: string | null
          raw_update?: NonNullable<Json>
          reply_text?: string | null
          status?: string
          text?: string | null
          update_id?: number
        }
        Relationships: []
      }
      telegram_pairing_codes: {
        Row: {
          code: string
          created_at: string
          expires_at: string
          owner_id: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at: string
          owner_id: string
          used_at?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string
          owner_id?: string
          used_at?: string | null
        }
        Relationships: []
      }
      telegram_updates: {
        Row: {
          created_at: string
          customer_id: string | null
          id: string
          owner_id: string | null
          parsed_action: Json | null
          raw_message: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id?: string | null
          id?: string
          owner_id?: string | null
          parsed_action?: Json | null
          raw_message: string
        }
        Update: {
          created_at?: string
          customer_id?: string | null
          id?: string
          owner_id?: string | null
          parsed_action?: Json | null
          raw_message?: string
        }
        Relationships: [
          {
            foreignKeyName: "telegram_updates_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      timeline_events: {
        Row: {
          created_at: string
          customer_id: string
          description: string | null
          id: string
          owner_id: string
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          description?: string | null
          id?: string
          owner_id?: string
          title: string
          type: string
        }
        Update: {
          created_at?: string
          customer_id?: string
          description?: string | null
          id?: string
          owner_id?: string
          title?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "timeline_events_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      transfers: {
        Row: {
          booking_id: string | null
          created_at: string
          customer_id: string
          datetime: string | null
          destination: string | null
          id: string
          notes: string | null
          number_of_passengers: number | null
          owner_id: string
          pickup_location: string | null
          status: Database["public"]["Enums"]["booking_status"] | null
          supplier: string | null
          transfer_type: string | null
        }
        ComputedFields: never
        Insert: {
          booking_id?: string | null
          created_at?: string
          customer_id: string
          datetime?: string | null
          destination?: string | null
          id?: string
          notes?: string | null
          number_of_passengers?: number | null
          owner_id?: string
          pickup_location?: string | null
          status?: Database["public"]["Enums"]["booking_status"] | null
          supplier?: string | null
          transfer_type?: string | null
        }
        Update: {
          booking_id?: string | null
          created_at?: string
          customer_id?: string
          datetime?: string | null
          destination?: string | null
          id?: string
          notes?: string | null
          number_of_passengers?: number | null
          owner_id?: string
          pickup_location?: string | null
          status?: Database["public"]["Enums"]["booking_status"] | null
          supplier?: string | null
          transfer_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "transfers_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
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
    }
    Enums: {
      app_role: "admin" | "user"
      booking_status: "pending" | "confirmed" | "cancelled"
      booking_trip_status:
        | "draft"
        | "quoted"
        | "confirmed"
        | "completed"
        | "cancelled"
      check_status: "pending" | "done" | "not_required"
      conversation_source: "whatsapp" | "telegram" | "manual"
      document_category:
        | "passport"
        | "flight_ticket"
        | "hotel_voucher"
        | "visa"
        | "insurance"
        | "invoice"
        | "supplier_document"
        | "other"
      payment_method: "cash" | "bank_transfer" | "credit_card" | "other"
      payment_type: "deposit" | "full" | "refund"
      task_priority: "low" | "medium" | "high" | "urgent"
      task_status: "open" | "in_progress" | "done" | "cancelled"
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
      app_role: ["admin", "user"],
      booking_status: ["pending", "confirmed", "cancelled"],
      booking_trip_status: [
        "draft",
        "quoted",
        "confirmed",
        "completed",
        "cancelled",
      ],
      check_status: ["pending", "done", "not_required"],
      conversation_source: ["whatsapp", "telegram", "manual"],
      document_category: [
        "passport",
        "flight_ticket",
        "hotel_voucher",
        "visa",
        "insurance",
        "invoice",
        "supplier_document",
        "other",
      ],
      payment_method: ["cash", "bank_transfer", "credit_card", "other"],
      payment_type: ["deposit", "full", "refund"],
      task_priority: ["low", "medium", "high", "urgent"],
      task_status: ["open", "in_progress", "done", "cancelled"],
    },
  },
} as const
