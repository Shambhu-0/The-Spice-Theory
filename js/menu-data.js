window.foodItems = [
    { 
        id: 1, 
        name: "Veg Spring Rolls", 
        category: "Starters", 
        price: 120, 
        description: "Crispy rolls filled with seasoned vegetables and served with a tangy dip.", 
        image: "images/starters/Springrolls.jpg", 
        type: "Veg", 
        spice: "Medium", 
        available: true 
    },

    { 
        id: 2, 
        name: "Paneer Tikka", 
        category: "Starters", 
        rice: 190, 
        description: "Soft paneer cubes marinated with yoghurt and aromatic spices, grilled until smoky.", 
        image: "images/starters/Paneer-Tikka.jpg", 
        type: "Veg", 
        spice: "Medium", 
        available: true 
    },
    { 
        id: 3, 
        name: "Chicken Seekh Kebab", 
        category: "Starters", 
        price: 220, 
        description: "Juicy minced chicken kebabs seasoned with herbs and traditional spices.", 
        image: "images/starters/Chicken-Sikh-Kabab.jpg", 
        type: "Non-Veg", 
        spice: "Spicy", 
        available: true 
    },
    { 
        id: 4, 
        name: "Paneer Butter Masala", 
        category: "Main Course", 
        price: 220, 
        description: "Paneer cooked in a rich and creamy tomato gravy with a touch of butter.", 
        image: "images/main-course/Paneer-Butter-Masala.jpg", 
        type: "Veg", 
        spice: "Medium", 
        available: true 
    },
    { 
        id: 5, 
        name: "Veg Biryani", 
        category: "Main Course", 
        price: 180, 
        description: "Fragrant basmati rice layered with vegetables, herbs and whole spices.", 
        image: "images/main-course/Veg-Biryani.jpg", 
        type: "Veg", 
        spice: "Medium", 
        available: true 
    },
    { 
        id: 6, 
        name: "Chicken Biryani", 
        category: "Main Course", 
        price: 260, 
        description: "Aromatic dum-style biryani served with tender chicken and cooling raita.", 
        image: "images/main-course/Chicken-Biryani.jpg", 
        type: "Non-Veg", 
        spice: "Spicy", 
        available: true 
    },
    { 
        id: 7, 
        name: "Veg Hakka Noodles", 
        category: "Chinese", 
        price: 160, 
        description: "Wok-tossed noodles with crunchy vegetables and a savoury sauce.", 
        image: "images/chinese/noodles.jpg", 
        type: "Veg", 
        spice: "Medium", 
        available: true 
    },
    { 
        id: 8, 
        name: "Chilli Paneer", 
        category: "Chinese", 
        price: 210, 
        description: "Crispy paneer tossed with peppers, onions and a spicy Indo-Chinese sauce.", 
        image: "images/chinese/Chilli-Paneer.jpg", 
        type: "Veg", 
        spice: "Spicy", 
        available: true 
    },
    { 
        id: 9, 
        name: "Chicken Fried Rice", 
        category: "Chinese", 
        price: 190, 
        description: "Fluffy rice stir-fried with chicken, vegetables and a light soy seasoning.", 
        image: "images/chinese/Chicken-Fried-Rice.jpg", 
        type: "Non-Veg", 
        spice: "Medium", 
        available: true 
    },
    { 
        id: 10, 
        name: "Classic Veg Burger", 
        category: "Fast Food", 
        price: 130, 
        description: "A toasted bun layered with a crispy veg patty, lettuce and house sauce.", 
        image: "images/fast-food/burger.jpg", 
        type: "Veg", 
        spice: "Mild", 
        available: true 
    },
    { 
        id: 11, 
        name: "Chicken Cheese Burger", 
        category: "Fast Food", 
        price: 190, 
        description: "A juicy chicken patty with melted cheese, fresh lettuce and creamy sauce.", 
        image: "images/fast-food/chicken.jpg", 
        type: "Non-Veg", 
        spice: "Mild", 
        available: true 
    },
    { 
        id: 12, 
        name: "French Fries", 
        category: "Fast Food", 
        price: 90, 
        description: "Golden, crispy potato fries lightly seasoned and served hot.", 
        image: "images/fast-food/fries.jpg", 
        type: "Veg", 
        spice: "Mild", 
        available: true 
    },
    { 
        id: 13, 
        name: "Chocolate Brownie", 
        category: "Desserts", 
        price: 100, 
        description: "A soft, fudgy chocolate brownie with a rich cocoa flavour.", 
        image: "images/desserts/brownie.jpg", 
        type: "Veg", 
        spice: "Not Spicy", 
        available: true 
    },
    { 
        id: 14, 
        name: "Gulab Jamun", 
        category: "Desserts", 
        price: 80, 
        description: "Warm, soft milk dumplings soaked in fragrant sugar syrup.", 
        image: "images/desserts/gulab-jamun.jpg", 
        type: "Veg", 
        spice: "Not Spicy", 
        available: true 
    },
    { 
        id: 15, 
        name: "Vanilla Ice Cream", 
        category: "Desserts", 
        price: 90, 
        description: "Classic creamy vanilla ice cream, a simple and refreshing finish.", 
        image: "images/desserts/ice-cream.jpg", 
        type: "Veg", 
        spice: "Not Spicy", 
        available: true 
    },
    { 
        id: 16, 
        name: "Fresh Lime Soda", 
        category: "Beverages", 
        price: 60, 
        description: "A refreshing mix of fresh lime, soda and a hint of sweetness.", 
        image: "images/beverages/lime-soda.jpg", 
        type: "Veg", 
        spice: "Not Spicy", 
        available: true 
    },
    { 
        id: 17, 
        name: "Chocolate Milkshake", 
        category: "Beverages", 
        price: 120, 
        description: "A thick and chilled chocolate milkshake topped with chocolate drizzle.", 
        image: "images/beverages/milkshake.jpg", 
        type: "Veg", 
        spice: "Not Spicy", 
        available: true 
    },
    { 
        id: 18, 
        name: "Masala Chaas", 
        category: "Beverages", 
        price: 50, 
        description: "A light yoghurt-based drink blended with roasted cumin and herbs.", 
        image: "images/beverages/chaas.jpg", 
        type: "Veg", 
        spice: "Not Spicy", 
        available: true 
    }
];
