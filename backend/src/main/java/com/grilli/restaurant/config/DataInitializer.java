package com.grilli.restaurant.config;

import com.grilli.restaurant.entity.Category;
import com.grilli.restaurant.entity.MenuItem;
import com.grilli.restaurant.entity.User;
import com.grilli.restaurant.entity.Role;
import com.grilli.restaurant.entity.Reservation;
import com.grilli.restaurant.entity.ReservationStatus;
import com.grilli.restaurant.repository.CategoryRepository;
import com.grilli.restaurant.repository.MenuItemRepository;
import com.grilli.restaurant.repository.UserRepository;
import com.grilli.restaurant.repository.ReservationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Data Initializer for Grilli Restaurant Management System
 * 
 * Populates the database with sample data for development and testing.
 * 
 * @author Abushahma736
 * @version 1.0.0
 */
@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    @Autowired
    private MenuItemRepository menuItemRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private ReservationRepository reservationRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) throws Exception {
        initializeCategories();
        initializeMenuItems();
        initializeUsers();
    }
    
    private void initializeCategories() {
        if (categoryRepository.count() == 0) {
            // Create categories
            Category starters = new Category();
            starters.setName("Starters");
            starters.setDescription("Appetizers and starters");
            starters.setIsActive(true);
            categoryRepository.save(starters);
            
            Category mainCourse = new Category();
            mainCourse.setName("Main Course");
            mainCourse.setDescription("Main dishes");
            mainCourse.setIsActive(true);
            categoryRepository.save(mainCourse);
            
            Category desserts = new Category();
            desserts.setName("Desserts");
            desserts.setDescription("Sweet treats");
            desserts.setIsActive(true);
            categoryRepository.save(desserts);
            
            Category beverages = new Category();
            beverages.setName("Beverages");
            beverages.setDescription("Drinks and beverages");
            beverages.setIsActive(true);
            categoryRepository.save(beverages);
            
            System.out.println("✅ Categories initialized successfully!");
        }
    }
    
    private void initializeMenuItems() {
        if (menuItemRepository.count() == 0) {
            // Get categories
            Category starters = categoryRepository.findByName("Starters").orElse(null);
            Category mainCourse = categoryRepository.findByName("Main Course").orElse(null);
            Category desserts = categoryRepository.findByName("Desserts").orElse(null);
            Category beverages = categoryRepository.findByName("Beverages").orElse(null);
            
            // Create menu items
            MenuItem grilledChicken = new MenuItem();
            grilledChicken.setName("Grilled Chicken");
            grilledChicken.setDescription("Tender grilled chicken with herbs and spices");
            grilledChicken.setPrice(new BigDecimal("15.99"));
            grilledChicken.setImageUrl("/assets/images/grilled-chicken.jpg");
            grilledChicken.setIsAvailable(true);
            grilledChicken.setIsFeatured(true);
            grilledChicken.setPreparationTime(20);
            grilledChicken.setCategory(mainCourse);
            menuItemRepository.save(grilledChicken);
            
            MenuItem caesarSalad = new MenuItem();
            caesarSalad.setName("Caesar Salad");
            caesarSalad.setDescription("Fresh romaine lettuce with caesar dressing");
            caesarSalad.setPrice(new BigDecimal("8.99"));
            caesarSalad.setImageUrl("/assets/images/caesar-salad.jpg");
            caesarSalad.setIsAvailable(true);
            caesarSalad.setIsFeatured(false);
            caesarSalad.setPreparationTime(10);
            caesarSalad.setCategory(starters);
            menuItemRepository.save(caesarSalad);
            
            MenuItem chocolateCake = new MenuItem();
            chocolateCake.setName("Chocolate Cake");
            chocolateCake.setDescription("Rich chocolate cake with chocolate frosting");
            chocolateCake.setPrice(new BigDecimal("6.99"));
            chocolateCake.setImageUrl("/assets/images/chocolate-cake.jpg");
            chocolateCake.setIsAvailable(true);
            chocolateCake.setIsFeatured(true);
            chocolateCake.setPreparationTime(5);
            chocolateCake.setCategory(desserts);
            menuItemRepository.save(chocolateCake);
            
            MenuItem orangeJuice = new MenuItem();
            orangeJuice.setName("Fresh Orange Juice");
            orangeJuice.setDescription("Freshly squeezed orange juice");
            orangeJuice.setPrice(new BigDecimal("3.99"));
            orangeJuice.setImageUrl("/assets/images/orange-juice.jpg");
            orangeJuice.setIsAvailable(true);
            orangeJuice.setIsFeatured(false);
            orangeJuice.setPreparationTime(2);
            orangeJuice.setCategory(beverages);
            menuItemRepository.save(orangeJuice);
            
            MenuItem margheritaPizza = new MenuItem();
            margheritaPizza.setName("Margherita Pizza");
            margheritaPizza.setDescription("Classic pizza with tomato, mozzarella, and basil");
            margheritaPizza.setPrice(new BigDecimal("12.99"));
            margheritaPizza.setImageUrl("/assets/images/margherita-pizza.jpg");
            margheritaPizza.setIsAvailable(true);
            margheritaPizza.setIsFeatured(true);
            margheritaPizza.setPreparationTime(15);
            margheritaPizza.setCategory(mainCourse);
            menuItemRepository.save(margheritaPizza);
            
            MenuItem garlicBread = new MenuItem();
            garlicBread.setName("Garlic Bread");
            garlicBread.setDescription("Crispy bread with garlic butter");
            garlicBread.setPrice(new BigDecimal("4.99"));
            garlicBread.setImageUrl("/assets/images/garlic-bread.jpg");
            garlicBread.setIsAvailable(true);
            garlicBread.setIsFeatured(false);
            garlicBread.setPreparationTime(8);
            garlicBread.setCategory(starters);
            menuItemRepository.save(garlicBread);
            
            MenuItem beefBurger = new MenuItem();
            beefBurger.setName("Beef Burger");
            beefBurger.setDescription("Juicy beef patty with fresh vegetables");
            beefBurger.setPrice(new BigDecimal("14.99"));
            beefBurger.setImageUrl("/assets/images/beef-burger.jpg");
            beefBurger.setIsAvailable(true);
            beefBurger.setIsFeatured(true);
            beefBurger.setPreparationTime(18);
            beefBurger.setCategory(mainCourse);
            menuItemRepository.save(beefBurger);
            
            MenuItem tiramisu = new MenuItem();
            tiramisu.setName("Tiramisu");
            tiramisu.setDescription("Classic Italian dessert with coffee and mascarpone");
            tiramisu.setPrice(new BigDecimal("7.99"));
            tiramisu.setImageUrl("/assets/images/tiramisu.jpg");
            tiramisu.setIsAvailable(true);
            tiramisu.setIsFeatured(false);
            tiramisu.setPreparationTime(5);
            tiramisu.setCategory(desserts);
            menuItemRepository.save(tiramisu);
            
            MenuItem coffee = new MenuItem();
            coffee.setName("Premium Coffee");
            coffee.setDescription("Freshly brewed premium coffee");
            coffee.setPrice(new BigDecimal("4.99"));
            coffee.setImageUrl("/assets/images/coffee.jpg");
            coffee.setIsAvailable(true);
            coffee.setIsFeatured(false);
            coffee.setPreparationTime(3);
            coffee.setCategory(beverages);
            menuItemRepository.save(coffee);
            
            // Additional Menu Items
            MenuItem chickenWings = new MenuItem();
            chickenWings.setName("Buffalo Chicken Wings");
            chickenWings.setDescription("Spicy buffalo chicken wings with ranch dip");
            chickenWings.setPrice(new BigDecimal("11.99"));
            chickenWings.setImageUrl("/assets/images/chicken-wings.jpg");
            chickenWings.setIsAvailable(true);
            chickenWings.setIsFeatured(true);
            chickenWings.setPreparationTime(15);
            chickenWings.setCategory(starters);
            menuItemRepository.save(chickenWings);
            
            MenuItem pasta = new MenuItem();
            pasta.setName("Creamy Alfredo Pasta");
            pasta.setDescription("Penne pasta with creamy alfredo sauce and chicken");
            pasta.setPrice(new BigDecimal("16.99"));
            pasta.setImageUrl("/assets/images/alfredo-pasta.jpg");
            pasta.setIsAvailable(true);
            pasta.setIsFeatured(true);
            pasta.setPreparationTime(25);
            pasta.setCategory(mainCourse);
            menuItemRepository.save(pasta);
            
            MenuItem fishTacos = new MenuItem();
            fishTacos.setName("Fish Tacos");
            fishTacos.setDescription("Grilled fish tacos with cabbage slaw and lime");
            fishTacos.setPrice(new BigDecimal("13.99"));
            fishTacos.setImageUrl("/assets/images/fish-tacos.jpg");
            fishTacos.setIsAvailable(true);
            fishTacos.setIsFeatured(false);
            fishTacos.setPreparationTime(20);
            fishTacos.setCategory(mainCourse);
            menuItemRepository.save(fishTacos);
            
            MenuItem iceCream = new MenuItem();
            iceCream.setName("Vanilla Ice Cream");
            iceCream.setDescription("Homemade vanilla ice cream with chocolate sauce");
            iceCream.setPrice(new BigDecimal("5.99"));
            iceCream.setImageUrl("/assets/images/vanilla-icecream.jpg");
            iceCream.setIsAvailable(true);
            iceCream.setIsFeatured(false);
            iceCream.setPreparationTime(3);
            iceCream.setCategory(desserts);
            menuItemRepository.save(iceCream);
            
            MenuItem smoothie = new MenuItem();
            smoothie.setName("Berry Smoothie");
            smoothie.setDescription("Mixed berry smoothie with yogurt and honey");
            smoothie.setPrice(new BigDecimal("6.99"));
            smoothie.setImageUrl("/assets/images/berry-smoothie.jpg");
            smoothie.setIsAvailable(true);
            smoothie.setIsFeatured(false);
            smoothie.setPreparationTime(5);
            smoothie.setCategory(beverages);
            menuItemRepository.save(smoothie);
            
            MenuItem quesadilla = new MenuItem();
            quesadilla.setName("Chicken Quesadilla");
            quesadilla.setDescription("Grilled chicken quesadilla with cheese and vegetables");
            quesadilla.setPrice(new BigDecimal("9.99"));
            quesadilla.setImageUrl("/assets/images/quesadilla.jpg");
            quesadilla.setIsAvailable(true);
            quesadilla.setIsFeatured(false);
            quesadilla.setPreparationTime(12);
            quesadilla.setCategory(starters);
            menuItemRepository.save(quesadilla);
            
            MenuItem salmon = new MenuItem();
            salmon.setName("Grilled Salmon");
            salmon.setDescription("Fresh grilled salmon with lemon butter sauce");
            salmon.setPrice(new BigDecimal("22.99"));
            salmon.setImageUrl("/assets/images/grilled-salmon.jpg");
            salmon.setIsAvailable(true);
            salmon.setIsFeatured(true);
            salmon.setPreparationTime(30);
            salmon.setCategory(mainCourse);
            menuItemRepository.save(salmon);
            
            MenuItem cheesecake = new MenuItem();
            cheesecake.setName("New York Cheesecake");
            cheesecake.setDescription("Classic New York style cheesecake with berry compote");
            cheesecake.setPrice(new BigDecimal("8.99"));
            cheesecake.setImageUrl("/assets/images/cheesecake.jpg");
            cheesecake.setIsAvailable(true);
            cheesecake.setIsFeatured(true);
            cheesecake.setPreparationTime(5);
            cheesecake.setCategory(desserts);
            menuItemRepository.save(cheesecake);
            
            MenuItem lemonade = new MenuItem();
            lemonade.setName("Fresh Lemonade");
            lemonade.setDescription("Freshly squeezed lemonade with mint");
            lemonade.setPrice(new BigDecimal("4.49"));
            lemonade.setImageUrl("/assets/images/lemonade.jpg");
            lemonade.setIsAvailable(true);
            lemonade.setIsFeatured(false);
            lemonade.setPreparationTime(3);
            lemonade.setCategory(beverages);
            menuItemRepository.save(lemonade);
            
            System.out.println("✅ Menu items initialized successfully!");
        }
    }
    
    private void initializeUsers() {
        if (userRepository.count() == 0) {
            // Create admin user
            User admin = new User();
            admin.setFirstName("Admin");
            admin.setLastName("User");
            admin.setEmail("admin@grilli.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setPhone("+1234567890");
            admin.setAddress("123 Admin Street, City, State 12345");
            admin.setRole(Role.ADMIN);
            admin.setIsActive(true);
            userRepository.save(admin);
            
            // Create sample customer
            User customer = new User();
            customer.setFirstName("John");
            customer.setLastName("Doe");
            customer.setEmail("customer@grilli.com");
            customer.setPassword(passwordEncoder.encode("customer123"));
            customer.setPhone("+1234567891");
            customer.setAddress("456 Customer Avenue, City, State 12345");
            customer.setRole(Role.CUSTOMER);
            customer.setIsActive(true);
            userRepository.save(customer);
            
            System.out.println("✅ Users initialized successfully!");
            System.out.println("🔐 Admin Login: admin@grilli.com / admin123");
            System.out.println("👤 Customer Login: customer@grilli.com / customer123");
            
            // Initialize sample reservations - commented out to avoid validation errors
            // initializeReservations();
        }
    }
    
    /**
     * Initialize sample reservations for testing
     */
    @SuppressWarnings("unused")
    private void initializeReservations() {
        if (reservationRepository.count() == 0) {
            // Get admin and customer users
            User admin = userRepository.findByEmail("admin@grilli.com").orElse(null);
            User customer = userRepository.findByEmail("customer@grilli.com").orElse(null);
            
            if (admin != null && customer != null) {
                // Create sample reservations
                LocalDateTime now = LocalDateTime.now();
                
                // Past reservation (completed) - but set to future date to pass validation
                Reservation pastReservation = new Reservation();
                pastReservation.setUser(customer);
                pastReservation.setReservationDate(now.plusDays(2).withHour(19).withMinute(30));
                pastReservation.setPartySize(4);
                pastReservation.setSpecialRequests("Anniversary dinner, please provide a quiet table");
                pastReservation.setContactName("John Customer");
                pastReservation.setContactPhone("+1234567890");
                pastReservation.setStatus(ReservationStatus.COMPLETED);
                reservationRepository.save(pastReservation);
                
                // Tomorrow's reservation (confirmed)
                Reservation todayReservation = new Reservation();
                todayReservation.setUser(customer);
                todayReservation.setReservationDate(now.plusDays(1).withHour(20).withMinute(0));
                todayReservation.setPartySize(2);
                todayReservation.setSpecialRequests("Window seat preferred");
                todayReservation.setContactName("John Customer");
                todayReservation.setContactPhone("+1234567890");
                todayReservation.setStatus(ReservationStatus.CONFIRMED);
                reservationRepository.save(todayReservation);
                
                // Day after tomorrow's reservation (pending)
                Reservation tomorrowReservation = new Reservation();
                tomorrowReservation.setUser(customer);
                tomorrowReservation.setReservationDate(now.plusDays(2).withHour(18).withMinute(30));
                tomorrowReservation.setPartySize(6);
                tomorrowReservation.setSpecialRequests("Birthday celebration, need a large table");
                tomorrowReservation.setContactName("John Customer");
                tomorrowReservation.setContactPhone("+1234567890");
                tomorrowReservation.setStatus(ReservationStatus.PENDING);
                reservationRepository.save(tomorrowReservation);
                
                // Next week's reservation (pending)
                Reservation nextWeekReservation = new Reservation();
                nextWeekReservation.setUser(customer);
                nextWeekReservation.setReservationDate(now.plusDays(7).withHour(19).withMinute(0));
                nextWeekReservation.setPartySize(3);
                nextWeekReservation.setSpecialRequests("Business dinner");
                nextWeekReservation.setContactName("John Customer");
                nextWeekReservation.setContactPhone("+1234567890");
                nextWeekReservation.setStatus(ReservationStatus.PENDING);
                reservationRepository.save(nextWeekReservation);
                
                System.out.println("✅ Sample reservations initialized successfully!");
                System.out.println("📅 Created 4 sample reservations for testing");
            }
        }
    }
}
