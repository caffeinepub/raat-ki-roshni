import Map "mo:core/Map";
import List "mo:core/List";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Principal "mo:core/Principal";

actor {
  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Float;
    category : Text;
    benefit : Text;
    imageUrl : Text;
  };

  type Inquiry = {
    id : Nat;
    name : Text;
    email : Text;
    message : Text;
  };

  type Favorites = List.List<Nat>;

  let products = Map.empty<Nat, Product>();
  let inquiries = Map.empty<Nat, Inquiry>();
  let favorites = Map.empty<Principal, Favorites>();

  var nextProductId = 1;
  var nextInquiryId = 1;

  // Seed initial products
  public shared ({ caller }) func seedProducts() : async () {
    if (products.size() == 0) {
      addInitialProduct("Velvet Night Lipstick", "A hydrating lipstick with a smooth velvet finish perfect for nighttime looks.", 12.99, "Lip Color", "Hydrating", "");
      addInitialProduct("Soothing Moonlight Eye Shadow", "A calming, gentle eyeshadow palette with relaxing hues.", 18.50, "Eye Shadow", "Soothing", "");
      addInitialProduct("Midnight Glow Foundation", "Lightweight foundation for an even complexion and radiant nighttime glow.", 25.00, "Foundation", "Calming", "");
      addInitialProduct("Dreamy Cheek Blush", "Blush with soft, dreamy tones for a natural nighttime flush.", 14.75, "Blush", "Gentle", "");
      addInitialProduct("Radiant Night Highlighter", "Highlighter for a subtle shimmer and radiant nighttime look.", 16.20, "Highlighter", "Glowing", "");
      addInitialProduct("Restorative Night Serum", "Serum to restore and replenish skin overnight.", 28.99, "Skincare", "Restorative", "");
      addInitialProduct("Nourishing Lip Balm", "Lip balm to nourish and hydrate lips overnight.", 7.99, "Lip Care", "Nourishing", "");
      addInitialProduct("Cooling Eye Gel", "Eye gel for a soothing and refreshing nighttime routine.", 22.50, "Skincare", "Cooling", "");
    };
  };

  func addInitialProduct(name : Text, description : Text, price : Float, category : Text, benefit : Text, imageUrl : Text) {
    let product : Product = {
      id = nextProductId;
      name;
      description;
      price;
      category;
      benefit;
      imageUrl;
    };
    products.add(nextProductId, product);
    nextProductId += 1;
  };

  // Product Catalog Management
  public shared ({ caller }) func addProduct(name : Text, description : Text, price : Float, category : Text, benefit : Text, imageUrl : Text) : async Nat {
    let product : Product = {
      id = nextProductId;
      name;
      description;
      price;
      category;
      benefit;
      imageUrl;
    };
    products.add(nextProductId, product);
    nextProductId += 1;
    product.id;
  };

  public shared ({ caller }) func updateProduct(id : Nat, name : Text, description : Text, price : Float, category : Text, benefit : Text, imageUrl : Text) : async () {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found!") };
      case (?_) {
        let updatedProduct : Product = {
          id;
          name;
          description;
          price;
          category;
          benefit;
          imageUrl;
        };
        products.add(id, updatedProduct);
      };
    };
  };

  public shared ({ caller }) func deleteProduct(id : Nat) : async () {
    if (not products.containsKey(id)) {
      Runtime.trap("Product not found!");
    };
    products.remove(id);
  };

  public query ({ caller }) func getProduct(id : Nat) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found!") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  // Favorites Management
  public shared ({ caller }) func addFavorite(productId : Nat) : async () {
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product does not exist!") };
      case (?_) {
        let userFavorites = switch (favorites.get(caller)) {
          case (null) { List.empty<Nat>() };
          case (?existing) { existing };
        };

        if (userFavorites.any(func(id) { id == productId })) {
          Runtime.trap("Product is already in favorites!");
        };

        userFavorites.add(productId);
        favorites.add(caller, userFavorites);
      };
    };
  };

  public shared ({ caller }) func removeFavorite(productId : Nat) : async () {
    switch (favorites.get(caller)) {
      case (null) { Runtime.trap("No favorites found for user") };
      case (?userFavorites) {
        let newFavorites = userFavorites.filter(func(id) { id != productId });
        favorites.add(caller, newFavorites);
      };
    };
  };

  public query ({ caller }) func getFavorites() : async [Product] {
    switch (favorites.get(caller)) {
      case (null) { [] };
      case (?userFavorites) {
        let productsArray = userFavorites.toArray();
        let productsIter = productsArray.map(func(id) { products.get(id) });
        let productsList = List.empty<Product>();
        productsIter.forEach(
          func(optProduct) {
            switch (optProduct) {
              case (null) {};
              case (?product) { productsList.add(product) };
            };
          }
        );
        productsList.toArray();
      };
    };
  };

  // Inquiry Management
  public shared ({ caller }) func submitInquiry(name : Text, email : Text, message : Text) : async () {
    let inquiry : Inquiry = {
      id = nextInquiryId;
      name;
      email;
      message;
    };
    inquiries.add(nextInquiryId, inquiry);
    nextInquiryId += 1;
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries.values().toArray();
  };
};
