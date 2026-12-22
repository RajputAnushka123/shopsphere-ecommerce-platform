package com.shopsphere.config;

import com.shopsphere.dto.ProductDtos.SpecItem;
import com.shopsphere.model.*;
import com.shopsphere.repository.*;
import com.shopsphere.service.MapperService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final OrderRepository orderRepository;
    private final PasswordEncoder passwordEncoder;
    private final MapperService mapper;

    public DataSeeder(
            CategoryRepository categoryRepository,
            ProductRepository productRepository,
            UserRepository userRepository,
            OrderRepository orderRepository,
            PasswordEncoder passwordEncoder,
            MapperService mapper) {
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.orderRepository = orderRepository;
        this.passwordEncoder = passwordEncoder;
        this.mapper = mapper;
    }

    @Override
    public void run(String... args) {
        if (categoryRepository.count() > 0) return;

        Category audio = saveCat("audio-headphones", "Audio & Headphones", "Wireless headphones, studio monitors, and smart speakers.", "headphones");
        Category watches = saveCat("smartwatches", "Smartwatches", "Fitness wearables, titanium watches, and bands.", "watch");
        Category workspace = saveCat("workspace-desk", "Workspace & Desk", "Mechanical keyboards, LED desk lamps, and smart mugs.", "monitor");
        Category travel = saveCat("bags-travel", "Bags & Travel", "Commuter laptop backpacks and weatherproof carry.", "briefcase");

        Product p1 = saveProd("SS-AUD-101", "Studio Wireless ANC Headphones", audio, "249.00", "299.00", 24, 4.8, 214, 98, true, false, true, "/images/headphones.jpg",
                "Engineered with hybrid active noise cancellation, 40mm custom dynamic drivers, and up to 45 hours of battery life.",
                List.of(new SpecItem("Driver Size", "40mm Dynamic Neodymium"), new SpecItem("Battery Life", "Up to 45 hours (ANC on)")));

        Product p2 = saveProd("SS-WRB-104", "ChronoFit Titanium Smartwatch", watches, "329.00", null, 5, 4.7, 168, 94, true, false, false, "/images/smartwatch.svg",
                "Grade-5 brushed titanium case paired with a crisp sapphire AMOLED display, dual-band GPS, and 7-day battery endurance.",
                List.of(new SpecItem("Case Material", "Grade-5 Brushed Titanium"), new SpecItem("Display", "1.43\" Sapphire AMOLED")));

        Product p3 = saveProd("SS-WRK-212", "Tactile Pro 75% Mechanical Keyboard", workspace, "159.00", "189.00", 18, 4.9, 342, 96, true, false, true, "/images/keyboard.svg",
                "Gasket-mounted 75% wireless mechanical keyboard with CNC aluminum chassis and double-shot PBT keycaps.",
                List.of(new SpecItem("Layout", "75% Compact (84 Keys)"), new SpecItem("Keycaps", "Double-shot Matte PBT")));

        Product p4 = saveProd("SS-TRV-188", "Metro Commuter 22L Laptop Backpack", travel, "118.00", null, 19, 4.6, 95, 88, true, false, false, "/images/backpack.jpg",
                "Weather-sealed 840D ballistic nylon commuter pack with suspended 16-inch laptop sleeve.",
                List.of(new SpecItem("Capacity", "22 Liters"), new SpecItem("Laptop Sleeve", "Up to 16\"")));

        Product p5 = saveProd("SS-AUD-205", "EchoWeave 360 Smart Speaker", audio, "129.00", null, 31, 4.8, 412, 95, false, true, false, "/images/speaker.jpg",
                "Omnidirectional acoustic wave guide fills medium-to-large rooms with balanced bass and crisp vocals.",
                List.of(new SpecItem("Audio Architecture", "360° Woofer + Dual Tweeters"), new SpecItem("Wireless", "Wi-Fi 6, AirPlay 2")));

        saveProd("SS-WRK-118", "LumenArc LED Desk Lamp", workspace, "94.00", "115.00", 15, 4.9, 189, 91, false, true, true, "/images/lamp.jpg",
                "Precision-balanced articulated task lamp with CRI 97+ glare-free optics and touch dimming.",
                List.of(new SpecItem("Color Accuracy", "CRI 97+ Full Spectrum"), new SpecItem("Color Temp", "2700K – 5600K")));

        saveProd("SS-WRK-301", "ThermalKeep Smart Ceramic Mug", workspace, "78.00", null, 28, 4.7, 276, 89, false, true, false, "/images/mug.svg",
                "Matte ceramic-coated stainless mug that holds your coffee or tea between 120°F and 145°F.",
                List.of(new SpecItem("Capacity", "12 oz (355 ml)"), new SpecItem("Battery Runtime", "90 minutes off-coaster")));

        saveProd("SS-CAM-901", "Aperture M10 Mirrorless Camera", audio, "899.00", null, 0, 4.9, 84, 86, false, true, false, "/images/camera.jpg",
                "Compact 26MP APS-C mirrorless camera with 5-axis in-body stabilization and 4K60 video capture.",
                List.of(new SpecItem("Sensor", "26.1 MP APS-C BSI CMOS"), new SpecItem("Video", "4K 60fps 10-bit")));

        // 8 additional curated products
        saveProd("SS-AUD-310", "PulseBuds Pro Wireless Earbuds", audio, "149.00", "179.00", 36, 4.8, 198, 92, false, false, true, "/images/earbuds.svg",
                "Featherweight true wireless earbuds with adaptive ANC, transparency mode, and Qi wireless charging case.",
                List.of(new SpecItem("Playtime", "8h + 24h Case"), new SpecItem("Water Resistance", "IPX5")));

        saveProd("SS-WRB-208", "AeroBand Active Fitness Tracker", watches, "119.00", null, 22, 4.6, 134, 85, false, false, false, "/images/tracker.svg",
                "Ultra-slim AMOLED fitness band with sleep staging, SpO2 monitoring, and 14-day battery endurance.",
                List.of(new SpecItem("Battery", "14 Days"), new SpecItem("Sensors", "HR, SpO2, Accelerometer")));

        saveProd("SS-WRB-315", "Horizon Hybrid Solar Watch", watches, "279.00", "319.00", 11, 4.9, 76, 87, false, false, true, "/images/solar-watch.svg",
                "Classic stainless analog dial powered by solar harvesting with discreet smart notifications.",
                List.of(new SpecItem("Movement", "Solar Hybrid Quartz"), new SpecItem("Crystal", "Sapphire Glass")));

        saveProd("SS-WRB-402", "Alpine Woven Nylon Watch Band", watches, "45.00", null, 45, 4.7, 112, 82, false, false, false, "/images/watch-band.svg",
                "Breathable double-layer woven nylon strap with corrosion-resistant titanium G-hook clasp.",
                List.of(new SpecItem("Lug Width", "22mm Universal"), new SpecItem("Clasp", "Brushed Titanium")));

        saveProd("SS-WRK-410", "GlidePro Ergonomic Wireless Mouse", workspace, "89.00", null, 27, 4.8, 231, 90, false, false, false, "/images/mouse.svg",
                "Sculpted multi-device wireless mouse with MagSpeed electromagnetic scroll wheel and 8000 DPI sensor.",
                List.of(new SpecItem("DPI Range", "200 – 8000 DPI"), new SpecItem("Connectivity", "Bluetooth / USB-C")));

        saveProd("SS-TRV-220", "Nomad Tech Organizer Pouch", travel, "49.00", null, 40, 4.8, 164, 89, false, false, false, "/images/tech-pouch.svg",
                "Accordion-style weatherproof tech caddy for chargers, SSDs, cables, and travel adapters.",
                List.of(new SpecItem("Material", "840D Ballistic Nylon"), new SpecItem("Pockets", "12 Elastic Loops & Mesh")));

        saveProd("SS-TRV-305", "Voyager Polycarbonate Carry-On", travel, "265.00", "295.00", 6, 4.9, 142, 93, false, false, true, "/images/carry-on.svg",
                "Aerospace-grade Makrolon polycarbonate hardshell carry-on with 360-degree Hinomoto silent wheels.",
                List.of(new SpecItem("Volume", "38 Liters (Cabin Approved)"), new SpecItem("Lock", "Integrated TSA Lock")));

        saveProd("SS-TRV-412", "Apex Crossbody Sling 6L", travel, "74.00", null, 18, 4.7, 88, 84, false, false, false, "/images/sling.svg",
                "Compact everyday sling with magnetic Fidlock buckle, padded tablet sleeve, and hidden rear pocket.",
                List.of(new SpecItem("Capacity", "6 Liters"), new SpecItem("Fits", "11\" Tablet & Mirrorless Camera")));

        // Admin user: Shiv
        saveUser("Shiv", "admin@shopsphere.com", "admin123", User.Role.ADMIN, User.Status.ACTIVE, "+91 98765 00100", "ShopSphere HQ, Bengaluru");

        // Customer users: Ganesha, Krishna, John, Ram, Janki, Gauri, Sita, Radha, Lalitha, Grace
        User ganesha = saveUser("Ganesha", "ganesha@example.com", "password123", User.Role.CUSTOMER, User.Status.ACTIVE, "+91 98765 43210", "42 MG Road, Indiranagar, Bengaluru 560038");
        User krishna = saveUser("Krishna", "krishna@example.com", "password123", User.Role.CUSTOMER, User.Status.ACTIVE, "+91 98765 43211", "18 Marine Drive, Mumbai 400020");
        User john = saveUser("John", "john@example.com", "password123", User.Role.CUSTOMER, User.Status.ACTIVE, "+1 (206) 555-0148", "742 Evergreen Terrace, Seattle, WA 98101");
        saveUser("Ram", "ram@example.com", "password123", User.Role.CUSTOMER, User.Status.ACTIVE, "+91 98765 43212", "14 Civil Lines, Ayodhya 224001");
        saveUser("Janki", "janki@example.com", "password123", User.Role.CUSTOMER, User.Status.ACTIVE, "+91 98765 43213", "9 Park Street, Kolkata 700016");
        saveUser("Gauri", "gauri@example.com", "password123", User.Role.CUSTOMER, User.Status.ACTIVE, "+91 98765 43214", "22 FC Road, Pune 411004");
        saveUser("Sita", "sita@example.com", "password123", User.Role.CUSTOMER, User.Status.ACTIVE, "+91 98765 43215", "7 Jubilee Hills, Hyderabad 500033");
        saveUser("Radha", "radha@example.com", "password123", User.Role.CUSTOMER, User.Status.ACTIVE, "+91 98765 43216", "55 Vrindavan Marg, Mathura 281001");
        saveUser("Lalitha", "lalitha@example.com", "password123", User.Role.CUSTOMER, User.Status.ACTIVE, "+91 98765 43217", "11 Besant Nagar, Chennai 600090");
        saveUser("Grace", "grace@example.com", "password123", User.Role.CUSTOMER, User.Status.ACTIVE, "+1 (415) 555-0192", "214 Market Street, San Francisco, CA 94105");

        saveOrder("#ORD-8584", ganesha, "42 MG Road, Indiranagar", "Bengaluru", "560038", "+91 98765 43210", "Visa ending in 4242 (Simulated)", Order.Status.Processing,
                List.of(p1, p3, p4), "526.00", "42.08", "568.08");
        saveOrder("#ORD-8583", krishna, "18 Marine Drive", "Mumbai", "400020", "+91 98765 43211", "Credit / Debit Card (Demo)", Order.Status.Shipped,
                List.of(p1), "249.00", "0.00", "249.00");
        saveOrder("#ORD-8582", john, "742 Evergreen Terrace", "Seattle", "98101", "+1 (206) 555-0148", "Cash on Delivery", Order.Status.Delivered,
                List.of(p5), "129.00", "0.00", "129.00");
    }

    private Category saveCat(String slug, String name, String desc, String icon) {
        Category c = new Category();
        c.setSlug(slug);
        c.setName(name);
        c.setDescription(desc);
        c.setIcon(icon);
        return categoryRepository.save(c);
    }

    private Product saveProd(String sku, String name, Category cat, String price, String compareAt, int stock,
                             double rating, int reviews, int pop, boolean feat, boolean best, boolean offer,
                             String img, String desc, List<SpecItem> specs) {
        Product p = new Product();
        p.setSku(sku);
        p.setName(name);
        p.setCategory(cat);
        p.setPrice(new BigDecimal(price));
        if (compareAt != null) p.setCompareAtPrice(new BigDecimal(compareAt));
        p.setStock(stock);
        p.setRating(rating);
        p.setReviewCount(reviews);
        p.setPopularity(pop);
        p.setFeatured(feat);
        p.setBestSeller(best);
        p.setSpecialOffer(offer);
        p.setStatus(stock == 0 ? Product.Status.OUT_OF_STOCK : Product.Status.ACTIVE);
        p.setImageUrl(img);
        p.setGalleryJson(mapper.toJson(List.of(img)));
        p.setDescription(desc);
        p.setSpecsJson(mapper.toJson(specs));
        return productRepository.save(p);
    }

    private User saveUser(String name, String email, String rawPass, User.Role role, User.Status status, String phone, String addr) {
        User u = new User();
        u.setFullName(name);
        u.setEmail(email);
        u.setPasswordHash(passwordEncoder.encode(rawPass));
        u.setRole(role);
        u.setStatus(status);
        u.setPhone(phone);
        u.setDefaultAddress(addr);
        return userRepository.save(u);
    }

    private void saveOrder(String code, User u, String street, String city, String zip, String phone, String pay,
                           Order.Status status, List<Product> prods, String sub, String tax, String total) {
        Order o = new Order();
        o.setOrderCode(code);
        o.setUser(u);
        o.setFullName(u.getFullName());
        o.setCustomerEmail(u.getEmail());
        o.setStreetAddress(street);
        o.setCity(city);
        o.setPostalCode(zip);
        o.setPhone(phone);
        o.setPaymentMethod(pay);
        o.setStatus(status);
        o.setSubtotal(new BigDecimal(sub));
        o.setTax(new BigDecimal(tax));
        o.setShipping(BigDecimal.ZERO);
        o.setTotalAmount(new BigDecimal(total));
        for (Product p : prods) {
            OrderItem item = new OrderItem();
            item.setOrder(o);
            item.setProductId(p.getId());
            item.setProductName(p.getName());
            item.setUnitPrice(p.getPrice());
            item.setQuantity(1);
            item.setImageUrl(p.getImageUrl());
            o.getItems().add(item);
        }
        orderRepository.save(o);
    }
}
