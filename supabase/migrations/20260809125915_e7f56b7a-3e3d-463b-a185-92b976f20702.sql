CREATE TABLE public.profiles (
    id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email text,
    full_name text,
    avatar_url text,
    bio text,
    location text,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (id = auth.uid());

CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK (id = auth.uid());

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

CREATE TABLE public.destinations (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    slug text UNIQUE NOT NULL,
    name text NOT NULL,
    country text NOT NULL,
    region text,
    description text NOT NULL,
    short_description text,
    hero_image text,
    thumbnail_image text,
    rating numeric(2,1) DEFAULT 0,
    review_count integer DEFAULT 0,
    best_time_to_visit text,
    average_cost numeric(10,2),
    currency text,
    languages text[],
    tags text[],
    featured boolean DEFAULT false,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

GRANT SELECT ON public.destinations TO anon;
GRANT SELECT ON public.destinations TO authenticated;
GRANT ALL ON public.destinations TO service_role;

ALTER TABLE public.destinations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Destinations are publicly readable"
  ON public.destinations FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE TABLE public.hotels (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    slug text UNIQUE NOT NULL,
    destination_id uuid REFERENCES public.destinations(id) ON DELETE CASCADE,
    name text NOT NULL,
    description text NOT NULL,
    short_description text,
    image text,
    images text[],
    rating numeric(2,1) DEFAULT 0,
    review_count integer DEFAULT 0,
    price_per_night numeric(10,2),
    currency text,
    amenities text[],
    address text,
    phone text,
    website text,
    check_in text,
    check_out text,
    tags text[],
    featured boolean DEFAULT false,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

GRANT SELECT ON public.hotels TO anon;
GRANT SELECT ON public.hotels TO authenticated;
GRANT ALL ON public.hotels TO service_role;

ALTER TABLE public.hotels ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Hotels are publicly readable"
  ON public.hotels FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE TABLE public.restaurants (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    slug text UNIQUE NOT NULL,
    destination_id uuid REFERENCES public.destinations(id) ON DELETE CASCADE,
    name text NOT NULL,
    description text NOT NULL,
    short_description text,
    image text,
    images text[],
    rating numeric(2,1) DEFAULT 0,
    review_count integer DEFAULT 0,
    cuisine_type text,
    price_range text,
    address text,
    phone text,
    website text,
    opening_hours jsonb,
    dietary_options text[],
    tags text[],
    featured boolean DEFAULT false,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

GRANT SELECT ON public.restaurants TO anon;
GRANT SELECT ON public.restaurants TO authenticated;
GRANT ALL ON public.restaurants TO service_role;

ALTER TABLE public.restaurants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Restaurants are publicly readable"
  ON public.restaurants FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE TABLE public.attractions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    slug text UNIQUE NOT NULL,
    destination_id uuid REFERENCES public.destinations(id) ON DELETE CASCADE,
    name text NOT NULL,
    description text NOT NULL,
    short_description text,
    image text,
    images text[],
    rating numeric(2,1) DEFAULT 0,
    review_count integer DEFAULT 0,
    category text,
    ticket_price numeric(10,2),
    currency text,
    duration text,
    address text,
    opening_hours jsonb,
    accessibility text[],
    tags text[],
    featured boolean DEFAULT false,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

GRANT SELECT ON public.attractions TO anon;
GRANT SELECT ON public.attractions TO authenticated;
GRANT ALL ON public.attractions TO service_role;

ALTER TABLE public.attractions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Attractions are publicly readable"
  ON public.attractions FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE TABLE public.travel_blogs (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    slug text UNIQUE NOT NULL,
    title text NOT NULL,
    excerpt text NOT NULL,
    content text NOT NULL,
    author_name text NOT NULL,
    author_avatar text,
    cover_image text,
    category text,
    tags text[],
    read_time integer,
    published_at timestamptz DEFAULT now(),
    featured boolean DEFAULT false,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

GRANT SELECT ON public.travel_blogs TO anon;
GRANT SELECT ON public.travel_blogs TO authenticated;
GRANT ALL ON public.travel_blogs TO service_role;

ALTER TABLE public.travel_blogs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Travel blogs are publicly readable"
  ON public.travel_blogs FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE TABLE public.reviews (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    entity_type text NOT NULL CHECK (entity_type IN ('destination', 'hotel', 'restaurant', 'attraction')),
    entity_id uuid NOT NULL,
    rating integer NOT NULL CHECK (rating BETWEEN 1 AND 5),
    title text,
    content text,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

GRANT SELECT ON public.reviews TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.reviews TO authenticated;
GRANT ALL ON public.reviews TO service_role;

ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Reviews are publicly readable"
  ON public.reviews FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Users can manage their own reviews"
  ON public.reviews FOR ALL
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE TABLE public.wishlists (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    entity_type text NOT NULL CHECK (entity_type IN ('destination', 'hotel', 'restaurant', 'attraction')),
    entity_id uuid NOT NULL,
    created_at timestamptz DEFAULT now(),
    UNIQUE(user_id, entity_type, entity_id)
);

GRANT SELECT, INSERT, DELETE ON public.wishlists TO authenticated;
GRANT ALL ON public.wishlists TO service_role;

ALTER TABLE public.wishlists ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own wishlist"
  ON public.wishlists FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can add to their own wishlist"
  ON public.wishlists FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can remove from their own wishlist"
  ON public.wishlists FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());

CREATE TABLE public.contact_inquiries (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name text NOT NULL,
    email text NOT NULL,
    subject text NOT NULL,
    message text NOT NULL,
    status text DEFAULT 'new',
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

GRANT INSERT ON public.contact_inquiries TO anon;
GRANT INSERT ON public.contact_inquiries TO authenticated;
GRANT SELECT, UPDATE, DELETE ON public.contact_inquiries TO service_role;

ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact inquiries"
  ON public.contact_inquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Service role can manage contact inquiries"
  ON public.contact_inquiries FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

CREATE TABLE public.ai_plans (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    destination text NOT NULL,
    duration_days integer NOT NULL,
    budget_level text,
    travel_style text,
    travelers integer,
    start_date date,
    itinerary jsonb NOT NULL,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

GRANT SELECT, INSERT, DELETE ON public.ai_plans TO authenticated;
GRANT ALL ON public.ai_plans TO service_role;

ALTER TABLE public.ai_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own AI plans"
  ON public.ai_plans FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create their own AI plans"
  ON public.ai_plans FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete their own AI plans"
  ON public.ai_plans FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_destinations_updated_at BEFORE UPDATE ON public.destinations
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_hotels_updated_at BEFORE UPDATE ON public.hotels
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_restaurants_updated_at BEFORE UPDATE ON public.restaurants
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_attractions_updated_at BEFORE UPDATE ON public.attractions
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_travel_blogs_updated_at BEFORE UPDATE ON public.travel_blogs
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_reviews_updated_at BEFORE UPDATE ON public.reviews
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_contact_inquiries_updated_at BEFORE UPDATE ON public.contact_inquiries
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_ai_plans_updated_at BEFORE UPDATE ON public.ai_plans
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

INSERT INTO public.destinations (slug, name, country, region, description, short_description, hero_image, thumbnail_image, rating, review_count, best_time_to_visit, average_cost, currency, languages, tags, featured) VALUES
('kyoto', 'Kyoto', 'Japan', 'Kansai', 'Kyoto is the cultural heart of Japan, famous for its classical Buddhist temples, as well as gardens, imperial palaces, Shinto shrines and traditional wooden houses. It''s also known for formal traditions such as kaiseki dining and geisha entertainers in the Gion district.', 'Ancient temples, serene gardens, and timeless traditions in Japan''s cultural capital.', 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=80', 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80', 4.8, 1240, 'Mar–May, Oct–Nov', 180, 'USD', ARRAY['Japanese', 'English'], ARRAY['Temples', 'Culture', 'Food', 'History'], true),
('santorini', 'Santorini', 'Greece', 'Cyclades', 'Santorini is one of the Cyclades islands in the Aegean Sea. It was devastated by a volcanic eruption in the 16th century BC, forever shaping its rugged landscape. The whitewashed, cubiform houses of its 2 principal towns, Fira and Oia, cling to cliffs above an underwater caldera.', 'Iconic blue domes, dramatic sunsets, and Aegean charm on a volcanic island.', 'https://images.unsplash.com/photo-1613395877344-13d4c79e4df1?auto=format&fit=crop&w=1600&q=80', 'https://images.unsplash.com/photo-1613395877344-13d4c79e4df1?auto=format&fit=crop&w=600&q=80', 4.9, 2150, 'Apr–Jun, Sep–Oct', 220, 'USD', ARRAY['Greek', 'English'], ARRAY['Beaches', 'Romance', 'Views', 'Luxury'], true),
('bali', 'Bali', 'Indonesia', 'Southeast Asia', 'Bali is an Indonesian island known for its forested volcanic mountains, iconic rice paddies, beaches and coral reefs. The island is home to religious sites such as cliffside Uluwatu Temple. To the south, the beachside city of Kuta has lively bars, while Seminyak, Sanur and Nusa Dua are popular resort towns.', 'Tropical temples, emerald rice terraces, and vibrant beach culture.', 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=80', 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80', 4.7, 1890, 'Apr–Oct', 95, 'USD', ARRAY['Indonesian', 'English'], ARRAY['Beach', 'Nature', 'Wellness', 'Culture'], true),
('paris', 'Paris', 'France', 'Île-de-France', 'Paris, France''s capital, is a major European city and a global center for art, fashion, gastronomy and culture. Its 19th-century cityscape is crisscrossed by wide boulevards and the River Seine. Beyond such landmarks as the Eiffel Tower and the 12th-century, Gothic Notre-Dame cathedral, the city is known for its cafe culture.', 'The City of Light — art, fashion, cuisine, and iconic landmarks.', 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80', 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80', 4.6, 3420, 'Apr–Jun, Sep–Nov', 200, 'USD', ARRAY['French', 'English'], ARRAY['Art', 'Romance', 'Food', 'History'], true),
('capetown', 'Cape Town', 'South Africa', 'Western Cape', 'Cape Town is a port city on South Africa''s southwest coast, on a peninsula beneath the imposing Table Mountain. Slowly rotating cable cars climb to the mountain''s flat top, from which there are sweeping views of the city, the busy harbor and boats heading for Robben Island, the notorious prison that once held Nelson Mandela.', 'Where mountains meet the ocean — wildlife, wine, and vibrant culture.', 'https://images.unsplash.com/photo-1580060839134-75a5edca2e27?auto=format&fit=crop&w=1600&q=80', 'https://images.unsplash.com/photo-1580060839134-75a5edca2e27?auto=format&fit=crop&w=600&q=80', 4.7, 980, 'Nov–Mar', 120, 'USD', ARRAY['English', 'Afrikaans'], ARRAY['Nature', 'Adventure', 'Wine', 'History'], false),
('marrakech', 'Marrakech', 'Morocco', 'Marrakesh-Safi', 'Marrakech, a former imperial city in western Morocco, is a major economic center and home to mosques, palaces and gardens. The medina is a densely packed, walled medieval city dating to the Berber Empire, with mazelike alleys where thriving souks sell traditional textiles, pottery and jewelry.', 'A sensory maze of souks, palaces, and desert gateways.', 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1600&q=80', 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=600&q=80', 4.5, 1120, 'Mar–May, Sep–Nov', 85, 'USD', ARRAY['Arabic', 'French', 'English'], ARRAY['Culture', 'Markets', 'Desert', 'Food'], false);

INSERT INTO public.hotels (slug, destination_id, name, description, short_description, image, images, rating, review_count, price_per_night, currency, amenities, address, phone, website, check_in, check_out, tags, featured) VALUES
('park-hyatt-kyoto', (SELECT id FROM public.destinations WHERE slug = 'kyoto'), 'Park Hyatt Kyoto', 'Set in the heart of the Higashiyama hills, Park Hyatt Kyoto offers a serene retreat with meticulously designed rooms, exceptional dining, and sweeping views of the city and surrounding mountains. The hotel blends contemporary luxury with traditional Japanese aesthetics.', 'Luxurious hillside retreat with traditional Japanese design and city views.', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80', ARRAY['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'], 4.9, 420, 850, 'USD', ARRAY['Spa', 'Fine Dining', 'Concierge', 'WiFi', 'Pool', 'Garden'], '360 Kodaiji Maruyama-cho, Higashiyama-ku, Kyoto', '+81 75-541-1234', 'https://kyoto.park.hyatt.com', '15:00', '12:00', ARRAY['Luxury', 'Spa', 'Views'], true),
('canaves-oia-santorini', (SELECT id FROM public.destinations WHERE slug = 'santorini'), 'Canaves Oia Suites', 'Carved into the cliffs of Oia, Canaves Oia Suites offers infinity pools, luxury suites, and breathtaking Caldera views. This award-winning boutique hotel is the epitome of Cycladic elegance and personalized service.', 'Clifftop suites with infinity pools and unforgettable Caldera views.', 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80', ARRAY['https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80'], 4.9, 680, 1200, 'USD', ARRAY['Infinity Pool', 'Spa', 'Restaurant', 'WiFi', 'Bar', 'Room Service'], 'Oia, 84702, Santorini', '+30 2286 071353', 'https://canaves.com', '15:00', '11:00', ARRAY['Luxury', 'Romance', 'Views'], true),
('ayana-bali', (SELECT id FROM public.destinations WHERE slug = 'bali'), 'AYANA Resort Bali', 'Spread across 90 hectares of cliff-top tropical gardens, AYANA Resort Bali features 19 restaurants and bars, 12 swimming pools, a world-renowned spa, and direct access to a private beach.', 'Clifftop resort with 12 pools, 19 restaurants, and a private beach.', 'https://images.unsplash.com/photo-1571003123894-1f059af53721?auto=format&fit=crop&w=800&q=80', ARRAY['https://images.unsplash.com/photo-1571003123894-1f059af53721?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1540541338287-4176f60c9ed2?auto=format&fit=crop&w=800&q=80'], 4.8, 1560, 380, 'USD', ARRAY['Pool', 'Spa', 'Beach', 'WiFi', 'Gym', 'Kids Club'], 'Jalan Karang Mas Sejahtera, Jimbaran, Bali', '+62 361 702222', 'https://ayana.com', '15:00', '12:00', ARRAY['Beach', 'Family', 'Spa'], true),
('le-meurice-paris', (SELECT id FROM public.destinations WHERE slug = 'paris'), 'Le Meurice', 'A true palace hotel in the heart of Paris, Le Meurice overlooks the Tuileries Garden and offers sumptuous rooms, Michelin-starred dining, and impeccable service fit for royalty.', 'Palace hotel overlooking the Tuileries Garden with Michelin-starred dining.', 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80', ARRAY['https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80'], 4.8, 890, 950, 'USD', ARRAY['Spa', 'Fine Dining', 'Concierge', 'WiFi', 'Bar', 'Valet'], '228 Rue de Rivoli, 75001 Paris', '+33 1 44 58 10 10', 'https://lemeuricedorchester.com', '15:00', '12:00', ARRAY['Luxury', 'Central', 'History'], true),
('one-only-cape-town', (SELECT id FROM public.destinations WHERE slug = 'capetown'), 'One&Only Cape Town', 'An urban resort on the Victoria & Alfred Waterfront, One&Only Cape Town features elegant rooms, a private marina, world-class spa, and dining by Nobu. It offers views of Table Mountain and the harbor.', 'Urban waterfront resort with Table Mountain views and Nobu dining.', 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80', ARRAY['https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1566665797739-1674de7a108a?auto=format&fit=crop&w=800&q=80'], 4.8, 540, 650, 'USD', ARRAY['Spa', 'Marina', 'Fine Dining', 'WiFi', 'Pool', 'Gym'], 'Dock Road, Victoria & Alfred Waterfront, Cape Town', '+27 21 431 5888', 'https://oneandonlycapetown.com', '14:00', '11:00', ARRAY['Luxury', 'Waterfront', 'Views'], false),
('royal-mansour-marrakech', (SELECT id FROM public.destinations WHERE slug = 'marrakech'), 'Royal Mansour Marrakech', 'Commissioned by the King of Morocco, Royal Mansour is a masterpiece of Moroccan craftsmanship. Each guest stays in a private riad with plunge pool, butler service, and access to three-Michelin-star dining.', 'A royal medina of private riads with butler service and starred dining.', 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80', ARRAY['https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80'], 4.9, 310, 1800, 'USD', ARRAY['Spa', 'Butler Service', 'Fine Dining', 'WiFi', 'Private Pool', 'Hammam'], 'Rue Abou Abbas El Sebti, Marrakech', '+212 529 80 80 80', 'https://royalmansour.com', '15:00', '12:00', ARRAY['Luxury', 'Palace', 'Spa'], false);

INSERT INTO public.restaurants (slug, destination_id, name, description, short_description, image, images, rating, review_count, cuisine_type, price_range, address, phone, website, opening_hours, dietary_options, tags, featured) VALUES
('kikunoi-kyoto', (SELECT id FROM public.destinations WHERE slug = 'kyoto'), 'Kikunoi Honten', 'A legendary three-Michelin-star kaiseki restaurant in Kyoto, Kikunoi serves exquisite seasonal multi-course meals in elegant traditional rooms. It has been run by the Murata family for generations.', 'Three-Michelin-star kaiseki dining in a historic family-run restaurant.', 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80', ARRAY['https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80'], 4.9, 280, 'Kaiseki', '$$$$', '459 Shimokawara-cho, Higashiyama-ku, Kyoto', '+81 75-561-0015', 'https://kikunoi.jp', '{"lunch": "11:30-13:30", "dinner": "17:00-20:00"}', ARRAY['Vegetarian options'], ARRAY['Michelin', 'Traditional', 'Fine Dining'], true),
('selene-santorini', (SELECT id FROM public.destinations WHERE slug = 'santorini'), 'Selene', 'Selene offers refined Greek cuisine using local Santorinian products, with a beautiful terrace overlooking the caldera. The restaurant celebrates the island''s volcanic terroir and culinary heritage.', 'Refined Greek cuisine celebrating Santorini''s volcanic terroir.', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80', ARRAY['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'], 4.8, 340, 'Greek', '$$$', 'Pyrgos, 84701, Santorini', '+30 2286 085969', 'https://selene.gr', '{"dinner": "18:30-22:30"}', ARRAY['Vegetarian', 'Gluten-free'], ARRAY['Views', 'Local', 'Fine Dining'], true),
('locavore-bali', (SELECT id FROM public.destinations WHERE slug = 'bali'), 'Locavore', 'Locavore in Ubud is a pioneer of modern Indonesian cuisine, championing locally sourced ingredients through inventive tasting menus. It has earned multiple accolades as one of Asia''s best restaurants.', 'Modern Indonesian cuisine with locally sourced ingredients in Ubud.', 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80', ARRAY['https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80'], 4.8, 510, 'Indonesian', '$$$', 'Jalan Dewisita 10, Ubud, Bali', '+62 361 977 733', 'https://locavore.co.id', '{"lunch": "12:00-15:00", "dinner": "18:00-22:00"}', ARRAY['Vegetarian', 'Vegan options'], ARRAY['Local', 'Innovative', 'Tasting Menu'], true),
('le-comptoir-du-relais-paris', (SELECT id FROM public.destinations WHERE slug = 'paris'), 'Le Comptoir du Relais', 'A beloved Left Bank bistro known for its convivial atmosphere, classic French dishes, and the magic touch of chef Yves Camdeborde. Expect a lively room, traditional fare, and an authentic Parisian experience.', 'Beloved Left Bank bistro serving classic French dishes with Parisian charm.', 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80', ARRAY['https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80'], 4.6, 780, 'French', '$$', '9 Carrefour de l''Odéon, 75006 Paris', '+33 1 44 27 07 97', 'https://comptoirdu6eme.com', '{"lunch": "12:00-14:30", "dinner": "19:00-23:00"}', ARRAY['Vegetarian options'], ARRAY['Bistro', 'Traditional', 'Casual'], true),
('test-kitchen-cape-town', (SELECT id FROM public.destinations WHERE slug = 'capetown'), 'The Test Kitchen', 'One of South Africa''s most celebrated restaurants, The Test Kitchen offers a bold, creative tasting menu that blends global techniques with local flavors in a stylish setting.', 'Award-winning tasting menu blending global techniques with local flavors.', 'https://images.unsplash.com/photo-1514933651103-005eec06c04f?auto=format&fit=crop&w=800&q=80', ARRAY['https://images.unsplash.com/photo-1514933651103-005eec06c04f?auto=format&fit=crop&w=800&q=80'], 4.8, 420, 'Contemporary', '$$$$', '375 Albert Road, Woodstock, Cape Town', '+27 21 447 2337', 'https://thetestkitchen.co.za', '{"dinner": "18:30-21:00"}', ARRAY['Vegetarian', 'Vegan options'], ARRAY['Innovative', 'Tasting Menu', 'Local'], false),
('nomad-marrakech', (SELECT id FROM public.destinations WHERE slug = 'marrakech'), 'Nomad', 'Nomad in the Marrakech medina offers a modern take on Moroccan cuisine, with rooftop dining, fresh market ingredients, and a relaxed atmosphere. It is a favorite for both locals and visitors.', 'Modern Moroccan cuisine with rooftop dining in the heart of the medina.', 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80', ARRAY['https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80'], 4.7, 560, 'Moroccan', '$$', '1 Derb Aarjane, Rahba Kedima, Marrakech', '+212 524 38 16 09', 'https://nomadmarrakech.com', '{"lunch": "12:00-15:00", "dinner": "19:00-23:00"}', ARRAY['Vegetarian', 'Vegan options'], ARRAY['Rooftop', 'Modern', 'Local'], false);

INSERT INTO public.attractions (slug, destination_id, name, description, short_description, image, images, rating, review_count, category, ticket_price, currency, duration, address, opening_hours, accessibility, tags, featured) VALUES
('fushimi-inari-kyoto', (SELECT id FROM public.destinations WHERE slug = 'kyoto'), 'Fushimi Inari Shrine', 'Famous for its thousands of vermilion torii gates, which straddle a network of trails behind its main buildings. The trails lead into the wooded forest of the sacred Mount Inari.', 'Thousands of vermilion torii gates winding through a sacred forest.', 'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?auto=format&fit=crop&w=800&q=80', ARRAY['https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?auto=format&fit=crop&w=800&q=80'], 4.8, 2100, 'Shrine', 0, 'USD', '2-3 hours', '68 Fukakusa Yabunouchicho, Fushimi Ward, Kyoto', '{"open": "00:00", "close": "23:59"}', ARRAY['Wheelchair accessible'], ARRAY['Culture', 'Hiking', 'Free'], true),
('oia-sunset-santorini', (SELECT id FROM public.destinations WHERE slug = 'santorini'), 'Oia Sunset', 'The village of Oia is renowned for its spectacular sunsets over the caldera. Crowds gather at the castle ruins and along the winding paths to watch the sky turn golden and violet.', 'The world''s most famous sunset over a volcanic caldera.', 'https://images.unsplash.com/photo-1613395877344-13d4c79e4df1?auto=format&fit=crop&w=800&q=80', ARRAY['https://images.unsplash.com/photo-1613395877344-13d4c79e4df1?auto=format&fit=crop&w=800&q=80'], 4.9, 3200, 'Viewpoint', 0, 'USD', '1-2 hours', 'Oia, 84702, Santorini', '{"open": "00:00", "close": "23:59"}', ARRAY['Limited accessibility'], ARRAY['Views', 'Romance', 'Free'], true),
('tegallalang-bali', (SELECT id FROM public.destinations WHERE slug = 'bali'), 'Tegallalang Rice Terraces', 'The Tegallalang Rice Terraces are famous for their scenic, stepped rice paddies and irrigation system known as subak. The lush green landscape offers beautiful photo opportunities and a glimpse into traditional Balinese farming.', 'Lush, cascading rice terraces sculpted by ancient irrigation.', 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80', ARRAY['https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80'], 4.7, 1500, 'Nature', 5, 'USD', '1-2 hours', 'Tegallalang, Gianyar, Bali', '{"open": "07:00", "close": "18:00"}', ARRAY['Uneven terrain'], ARRAY['Nature', 'Photography', 'Culture'], true),
('eiffel-tower-paris', (SELECT id FROM public.destinations WHERE slug = 'paris'), 'Eiffel Tower', 'The Eiffel Tower is a wrought-iron lattice tower on the Champ de Mars in Paris. It is the most-visited paid monument in the world and an enduring symbol of France and Paris.', 'The iconic iron lady and symbol of Paris.', 'https://images.unsplash.com/photo-1511739001486-6bfe10ce7859?auto=format&fit=crop&w=800&q=80', ARRAY['https://images.unsplash.com/photo-1511739001486-6bfe10ce7859?auto=format&fit=crop&w=800&q=80'], 4.6, 5600, 'Landmark', 35, 'USD', '2-3 hours', 'Champ de Mars, 5 Av. Anatole France, 75007 Paris', '{"open": "09:00", "close": "23:45"}', ARRAY['Wheelchair accessible'], ARRAY['Landmark', 'Views', 'History'], true),
('table-mountain-cape-town', (SELECT id FROM public.destinations WHERE slug = 'capetown'), 'Table Mountain', 'Table Mountain is a flat-topped mountain forming a prominent landmark overlooking Cape Town. Visitors can hike to the summit or take the cableway for panoramic views of the city and ocean.', 'Flat-topped mountain with panoramic views over Cape Town.', 'https://images.unsplash.com/photo-1580060839134-75a5edca2e27?auto=format&fit=crop&w=800&q=80', ARRAY['https://images.unsplash.com/photo-1580060839134-75a5edca2e27?auto=format&fit=crop&w=800&q=80'], 4.8, 1800, 'Nature', 25, 'USD', '3-5 hours', 'Table Mountain National Park, Cape Town', '{"open": "08:00", "close": "18:00"}', ARRAY['Cableway accessible'], ARRAY['Nature', 'Hiking', 'Views'], false),
('jardin-majorelle-marrakech', (SELECT id FROM public.destinations WHERE slug = 'marrakech'), 'Jardin Majorelle', 'The Majorelle Garden is a two-and-a-half-acre botanical garden and artist''s landscape garden in Marrakech. It was created by French Orientalist artist Jacques Majorelle and later restored by Yves Saint-Laurent.', 'A vibrant botanical garden of cobalt blue and exotic plants.', 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=800&q=80', ARRAY['https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=800&q=80'], 4.7, 1400, 'Garden', 15, 'USD', '1-2 hours', 'Rue Yves Saint Laurent, Marrakech', '{"open": "08:00", "close": "18:00"}', ARRAY['Wheelchair accessible'], ARRAY['Garden', 'Art', 'Culture'], false);

INSERT INTO public.travel_blogs (slug, title, excerpt, content, author_name, author_avatar, cover_image, category, tags, read_time, published_at, featured) VALUES
('first-time-kyoto-guide', 'First-Timer''s Guide to Kyoto', 'Everything you need to know before visiting Japan''s ancient capital — temples, districts, food etiquette, and seasonal highlights.', 'Kyoto is a city that rewards slow travel. Begin at Fushimi Inari Shrine early in the morning to avoid crowds, then wander through the torii gates up Mount Inari. In the afternoon, visit Kiyomizu-dera for panoramic views of the city. The Gion district is best explored at dusk when lantern light spills onto the wooden facades of traditional machiya houses. Don''t miss a kaiseki dinner, a multi-course meal that reflects the season. Etiquette tips: remove shoes when entering temples, speak quietly, and never touch geisha for photos. Spring cherry blossoms and autumn maple leaves are peak seasons, but Kyoto is beautiful year-round.', 'Elena Tanaka', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80', 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=80', 'Guides', ARRAY['Japan', 'Culture', 'Temples'], 8, now(), true),
('santorini-beyond-oia', 'Santorini Beyond Oia', 'Oia is gorgeous, but the real magic of Santorini lies in its wineries, archaeological sites, and lesser-known villages.', 'Yes, Oia''s sunset is legendary. But wake up early and hike from Fira to Oia along the caldera rim for views you''ll have mostly to yourself. Stop at Santo Wines for a volcanic wine tasting, then visit the ancient ruins of Akrotiri, a Minoan settlement preserved by volcanic ash. Pyrgos village offers the island''s highest point and a maze of blue-domed churches. For beaches, the Red Beach and Vlychada offer dramatic landscapes. End with a dinner at a family-run taverna in Megalochori.', 'Marco Rossi', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80', 'https://images.unsplash.com/photo-1613395877344-13d4c79e4df1?auto=format&fit=crop&w=1600&q=80', 'Island Hopping', ARRAY['Greece', 'Wine', 'Beaches'], 6, now(), true),
('bali-ubud-itinerary', 'The Perfect 3-Day Ubud Itinerary', 'Ubud is the cultural soul of Bali. Here is a relaxed 3-day plan covering temples, rice terraces, monkeys, and wellness.', 'Day 1: Start at the Tegallalang Rice Terraces at sunrise, then visit the Sacred Monkey Forest Sanctuary. In the evening, attend a Kecak fire dance at Uluwatu Temple. Day 2: Explore the Ubud Art Market, visit the Tirta Empul water temple for purification, and unwind with a Balinese massage. Day 3: Take a cooking class in a local village and walk the Campuhan Ridge for sunset. Eat at Locavore for modern Indonesian cuisine or at a local warung for nasi campur.', 'Sarah Jenkins', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80', 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=80', 'Itineraries', ARRAY['Bali', 'Wellness', 'Food'], 7, now(), true),
('paris-hidden-gems', 'Hidden Paris: Secret Spots Locals Love', 'Skip the tourist traps and discover the Paris that locals adore — covered passages, hidden gardens, and neighborhood bistros.', 'Paris reveals its charm in the details. Wander through the covered passages of Galerie Vivienne and Passage des Panoramas, 19th-century glass-roofed shopping arcades. Visit the Musée de la Chasse et de la Nature for an eccentric, intimate museum experience. Relax in the Jardin des Plantes or the Promenade Plantée, Paris''s elevated park. For food, head to the Marché des Enfants Rouges, the oldest covered market in Paris, where you can eat at communal stalls. End the day with a wine bar in the 11th arrondissement.', 'Julien Moreau', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80', 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80', 'City Guides', ARRAY['Paris', 'Local', 'Food'], 6, now(), false),
('cape-town-road-trip', 'Cape Town to the Cape of Good Hope', 'A scenic road trip along the Cape Peninsula — penguins, dramatic cliffs, and the southern tip of Africa.', 'Start in Cape Town and drive along Chapman''s Peak Drive, one of the world''s most scenic coastal roads. Stop at Boulders Beach to see the African penguin colony. Continue to the Cape of Good Hope and Cape Point, where the Indian and Atlantic Oceans meet. On the way back, visit the charming fishing village of Kalk Bay for dinner. Allow a full day, bring layers for wind, and pack a picnic. The views are spectacular at every turn.', 'Thandi Nkosi', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80', 'https://images.unsplash.com/photo-1580060839134-75a5edca2e27?auto=format&fit=crop&w=1600&q=80', 'Road Trips', ARRAY['South Africa', 'Nature', 'Adventure'], 5, now(), false),
('marrakech-souks-guide', 'Navigating the Souks of Marrakech', 'A practical guide to the colorful, chaotic, and captivating markets of Marrakech.', 'The souks of Marrakech are organized by trade: leather, metalwork, textiles, spices, and carpets. Start at the Rahba Kedima spice square and let yourself get lost. Bargaining is expected — start at half the asking price and negotiate with humor. Watch artisans at work in the metalworkers'' quarter. Stop for mint tea and pastries at a rooftop cafe. The best time to visit is mid-morning when the alleys are lively but not overwhelming. Wear comfortable shoes and keep small bills handy.', 'Amina El Fassi', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80', 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1600&q=80', 'Culture', ARRAY['Morocco', 'Markets', 'Shopping'], 6, now(), false);

INSERT INTO public.contact_inquiries (name, email, subject, message, status, created_at) VALUES
('Alice Morgan', 'alice@example.com', 'Wedding trip planning', 'We are planning a honeymoon to Santorini and would love help with a 10-day itinerary.', 'new', now() - interval '1 day'),
('David Chen', 'david@example.com', 'Group booking', 'Can you help arrange a group tour to Kyoto for 12 people in April?', 'responded', now() - interval '3 days');