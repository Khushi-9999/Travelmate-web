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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      ai_plans: {
        Row: {
          budget_level: string | null
          created_at: string | null
          destination: string
          duration_days: number
          id: string
          itinerary: Json
          start_date: string | null
          travel_style: string | null
          travelers: number | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          budget_level?: string | null
          created_at?: string | null
          destination: string
          duration_days: number
          id?: string
          itinerary: Json
          start_date?: string | null
          travel_style?: string | null
          travelers?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          budget_level?: string | null
          created_at?: string | null
          destination?: string
          duration_days?: number
          id?: string
          itinerary?: Json
          start_date?: string | null
          travel_style?: string | null
          travelers?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      attractions: {
        Row: {
          accessibility: string[] | null
          address: string | null
          category: string | null
          created_at: string | null
          currency: string | null
          description: string
          destination_id: string | null
          duration: string | null
          featured: boolean | null
          id: string
          image: string | null
          images: string[] | null
          name: string
          opening_hours: Json | null
          rating: number | null
          review_count: number | null
          short_description: string | null
          slug: string
          tags: string[] | null
          ticket_price: number | null
          updated_at: string | null
        }
        Insert: {
          accessibility?: string[] | null
          address?: string | null
          category?: string | null
          created_at?: string | null
          currency?: string | null
          description: string
          destination_id?: string | null
          duration?: string | null
          featured?: boolean | null
          id?: string
          image?: string | null
          images?: string[] | null
          name: string
          opening_hours?: Json | null
          rating?: number | null
          review_count?: number | null
          short_description?: string | null
          slug: string
          tags?: string[] | null
          ticket_price?: number | null
          updated_at?: string | null
        }
        Update: {
          accessibility?: string[] | null
          address?: string | null
          category?: string | null
          created_at?: string | null
          currency?: string | null
          description?: string
          destination_id?: string | null
          duration?: string | null
          featured?: boolean | null
          id?: string
          image?: string | null
          images?: string[] | null
          name?: string
          opening_hours?: Json | null
          rating?: number | null
          review_count?: number | null
          short_description?: string | null
          slug?: string
          tags?: string[] | null
          ticket_price?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "attractions_destination_id_fkey"
            columns: ["destination_id"]
            isOneToOne: false
            referencedRelation: "destinations"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_inquiries: {
        Row: {
          created_at: string | null
          email: string
          id: string
          message: string
          name: string
          status: string | null
          subject: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          email: string
          id?: string
          message: string
          name: string
          status?: string | null
          subject: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          id?: string
          message?: string
          name?: string
          status?: string | null
          subject?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      destinations: {
        Row: {
          address: string | null
          average_cost: number | null
          average_weather: string | null
          best_time_to_visit: string | null
          city: string | null
          closing_time: string | null
          country: string
          created_at: string | null
          culture: string | null
          currency: string | null
          description: string
          emergency_info: Json
          entry_fee: string | null
          famous_food: string[]
          featured: boolean | null
          hero_image: string | null
          history: string | null
          how_to_reach: string | null
          id: string
          languages: string[] | null
          latitude: number | null
          local_transport: string | null
          longitude: number | null
          name: string
          nearby_places: Json
          opening_time: string | null
          popular_attractions: string[] | null
          rating: number | null
          region: string | null
          review_count: number | null
          shopping_places: Json | null
          short_description: string | null
          slug: string
          state: string | null
          tags: string[] | null
          temperature_range: string | null
          thumbnail_image: string | null
          tourist_notes: string[] | null
          travel_info: string | null
          travel_tips: string[]
          updated_at: string | null
          why_famous: string | null
        }
        Insert: {
          address?: string | null
          average_cost?: number | null
          average_weather?: string | null
          best_time_to_visit?: string | null
          city?: string | null
          closing_time?: string | null
          country: string
          created_at?: string | null
          culture?: string | null
          currency?: string | null
          description: string
          emergency_info?: Json
          entry_fee?: string | null
          famous_food?: string[]
          featured?: boolean | null
          hero_image?: string | null
          history?: string | null
          how_to_reach?: string | null
          id?: string
          languages?: string[] | null
          latitude?: number | null
          local_transport?: string | null
          longitude?: number | null
          name: string
          nearby_places?: Json
          opening_time?: string | null
          popular_attractions?: string[] | null
          rating?: number | null
          region?: string | null
          review_count?: number | null
          shopping_places?: Json | null
          short_description?: string | null
          slug: string
          state?: string | null
          tags?: string[] | null
          temperature_range?: string | null
          thumbnail_image?: string | null
          tourist_notes?: string[] | null
          travel_info?: string | null
          travel_tips?: string[]
          updated_at?: string | null
          why_famous?: string | null
        }
        Update: {
          address?: string | null
          average_cost?: number | null
          average_weather?: string | null
          best_time_to_visit?: string | null
          city?: string | null
          closing_time?: string | null
          country?: string
          created_at?: string | null
          culture?: string | null
          currency?: string | null
          description?: string
          emergency_info?: Json
          entry_fee?: string | null
          famous_food?: string[]
          featured?: boolean | null
          hero_image?: string | null
          history?: string | null
          how_to_reach?: string | null
          id?: string
          languages?: string[] | null
          latitude?: number | null
          local_transport?: string | null
          longitude?: number | null
          name?: string
          nearby_places?: Json
          opening_time?: string | null
          popular_attractions?: string[] | null
          rating?: number | null
          region?: string | null
          review_count?: number | null
          shopping_places?: Json | null
          short_description?: string | null
          slug?: string
          state?: string | null
          tags?: string[] | null
          temperature_range?: string | null
          thumbnail_image?: string | null
          tourist_notes?: string[] | null
          travel_info?: string | null
          travel_tips?: string[]
          updated_at?: string | null
          why_famous?: string | null
        }
        Relationships: []
      }
      hotels: {
        Row: {
          address: string | null
          amenities: string[] | null
          check_in: string | null
          check_out: string | null
          created_at: string | null
          currency: string | null
          description: string
          destination_id: string | null
          featured: boolean | null
          id: string
          image: string | null
          images: string[] | null
          name: string
          phone: string | null
          price_per_night: number | null
          rating: number | null
          review_count: number | null
          short_description: string | null
          slug: string
          tags: string[] | null
          updated_at: string | null
          website: string | null
        }
        Insert: {
          address?: string | null
          amenities?: string[] | null
          check_in?: string | null
          check_out?: string | null
          created_at?: string | null
          currency?: string | null
          description: string
          destination_id?: string | null
          featured?: boolean | null
          id?: string
          image?: string | null
          images?: string[] | null
          name: string
          phone?: string | null
          price_per_night?: number | null
          rating?: number | null
          review_count?: number | null
          short_description?: string | null
          slug: string
          tags?: string[] | null
          updated_at?: string | null
          website?: string | null
        }
        Update: {
          address?: string | null
          amenities?: string[] | null
          check_in?: string | null
          check_out?: string | null
          created_at?: string | null
          currency?: string | null
          description?: string
          destination_id?: string | null
          featured?: boolean | null
          id?: string
          image?: string | null
          images?: string[] | null
          name?: string
          phone?: string | null
          price_per_night?: number | null
          rating?: number | null
          review_count?: number | null
          short_description?: string | null
          slug?: string
          tags?: string[] | null
          updated_at?: string | null
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hotels_destination_id_fkey"
            columns: ["destination_id"]
            isOneToOne: false
            referencedRelation: "destinations"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string
          location: string | null
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          location?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          location?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      restaurants: {
        Row: {
          address: string | null
          created_at: string | null
          cuisine_type: string | null
          description: string
          destination_id: string | null
          dietary_options: string[] | null
          featured: boolean | null
          id: string
          image: string | null
          images: string[] | null
          name: string
          opening_hours: Json | null
          phone: string | null
          price_range: string | null
          rating: number | null
          review_count: number | null
          short_description: string | null
          slug: string
          tags: string[] | null
          updated_at: string | null
          website: string | null
        }
        Insert: {
          address?: string | null
          created_at?: string | null
          cuisine_type?: string | null
          description: string
          destination_id?: string | null
          dietary_options?: string[] | null
          featured?: boolean | null
          id?: string
          image?: string | null
          images?: string[] | null
          name: string
          opening_hours?: Json | null
          phone?: string | null
          price_range?: string | null
          rating?: number | null
          review_count?: number | null
          short_description?: string | null
          slug: string
          tags?: string[] | null
          updated_at?: string | null
          website?: string | null
        }
        Update: {
          address?: string | null
          created_at?: string | null
          cuisine_type?: string | null
          description?: string
          destination_id?: string | null
          dietary_options?: string[] | null
          featured?: boolean | null
          id?: string
          image?: string | null
          images?: string[] | null
          name?: string
          opening_hours?: Json | null
          phone?: string | null
          price_range?: string | null
          rating?: number | null
          review_count?: number | null
          short_description?: string | null
          slug?: string
          tags?: string[] | null
          updated_at?: string | null
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "restaurants_destination_id_fkey"
            columns: ["destination_id"]
            isOneToOne: false
            referencedRelation: "destinations"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          content: string | null
          created_at: string | null
          entity_id: string
          entity_type: string
          id: string
          rating: number
          title: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          content?: string | null
          created_at?: string | null
          entity_id: string
          entity_type: string
          id?: string
          rating: number
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          rating?: number
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      travel_blogs: {
        Row: {
          author_avatar: string | null
          author_name: string
          category: string | null
          content: string
          cover_image: string | null
          created_at: string | null
          excerpt: string
          featured: boolean | null
          id: string
          published_at: string | null
          read_time: number | null
          slug: string
          tags: string[] | null
          title: string
          updated_at: string | null
        }
        Insert: {
          author_avatar?: string | null
          author_name: string
          category?: string | null
          content: string
          cover_image?: string | null
          created_at?: string | null
          excerpt: string
          featured?: boolean | null
          id?: string
          published_at?: string | null
          read_time?: number | null
          slug: string
          tags?: string[] | null
          title: string
          updated_at?: string | null
        }
        Update: {
          author_avatar?: string | null
          author_name?: string
          category?: string | null
          content?: string
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string
          featured?: boolean | null
          id?: string
          published_at?: string | null
          read_time?: number | null
          slug?: string
          tags?: string[] | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      wishlists: {
        Row: {
          created_at: string | null
          entity_id: string
          entity_type: string
          id: string
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          entity_id: string
          entity_type: string
          id?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
