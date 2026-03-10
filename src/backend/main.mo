import Array "mo:core/Array";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  public type Seller = {
    id : Principal;
    name : Text;
    email : Text;
    description : ?Text;
    contactEmail : Text;
  };

  public type DigitalProduct = {
    id : Nat;
    sellerId : Principal;
    title : Text;
    description : Text;
    price : ?Nat;
    file : ?Storage.ExternalBlob;
    photo : ?Storage.ExternalBlob;
  };

  public type Order = {
    id : Nat;
    productId : Nat;
    buyerName : Text;
    buyerEmail : Text;
    status : {
      #pending;
      #fulfilled;
    };
  };

  let sellers = Map.empty<Principal, Seller>();
  let orders = Map.empty<Nat, Order>();
  let products = Map.empty<Nat, DigitalProduct>();

  var nextProductId = 0;
  var nextOrderId = 0;

  // Seller functions
  public shared ({ caller }) func saveCallerUserProfile(seller : Seller) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };

    let existing = sellers.get(caller);
    let updatedSeller = switch (existing) {
      case (null) {
        {
          seller with
          id = caller;
        };
      };
      case (?old) {
        {
          seller with
          id = caller;
          description = switch (seller.description, old.description) {
            case (?new, _) { ?new };
            case (null, oldDesc) { oldDesc };
          };
          contactEmail = if (seller.contactEmail != "") { seller.contactEmail } else { old.contactEmail };
          email = if (seller.email != "") { seller.email } else { old.email };
        };
      };
    };
    sellers.add(caller, updatedSeller);
  };

  public query ({ caller }) func getCallerUserProfile() : async ?Seller {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    sellers.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?Seller {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    sellers.get(user);
  };

  // Digital product management
  public shared ({ caller }) func createProduct(title : Text, description : Text, price : ?Nat, file : ?Storage.ExternalBlob) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create products");
    };
    switch (sellers.get(caller)) {
      case (null) { Runtime.trap("Seller not found") };
      case (?_) {
        let productId = nextProductId;
        let product : DigitalProduct = {
          id = productId;
          sellerId = caller;
          title;
          description;
          price;
          file;
          photo = null;
        };
        products.add(productId, product);
        nextProductId += 1;
        productId;
      };
    };
  };

  public shared ({ caller }) func updateProduct(productId : Nat, title : Text, description : Text, price : ?Nat, file : ?Storage.ExternalBlob) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update products");
    };
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) {
        if (product.sellerId != caller) {
          Runtime.trap("Unauthorized: Can only update your own products");
        };
        let updatedProduct = {
          product with
          title;
          description;
          price;
          file;
        };
        products.add(productId, updatedProduct);
      };
    };
  };

  // Product photo management
  public shared ({ caller }) func uploadProductPhoto(productId : Nat, photo : Storage.ExternalBlob) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can upload product photos");
    };
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) {
        if (product.sellerId != caller) {
          Runtime.trap("Unauthorized: Can only upload photos for your own products");
        };
        products.add(productId, { product with photo = ?photo });
      };
    };
  };

  // Order management
  public shared ({ caller }) func createOrder(productId : Nat, buyerName : Text, buyerEmail : Text) : async Nat {
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?_) {
        let orderId = nextOrderId;
        let order : Order = {
          id = orderId;
          productId;
          buyerName;
          buyerEmail;
          status = #pending;
        };
        orders.add(orderId, order);
        nextOrderId += 1;
        orderId;
      };
    };
  };

  public shared ({ caller }) func fulfillOrder(orderId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can fulfill orders");
    };
    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order not found") };
      case (?order) {
        switch (products.get(order.productId)) {
          case (?product) {
            if (product.sellerId != caller) {
              Runtime.trap("Unauthorized: Can only fulfill orders for your own products");
            };
            orders.add(orderId, { order with status = #fulfilled });
          };
          case (null) { Runtime.trap("Product not found") };
        };
      };
    };
  };

  public query ({ caller }) func getProduct(productId : Nat) : async DigitalProduct {
    switch (products.get(productId)) {
      case (?p) { p };
      case (null) { Runtime.trap("Product not found") };
    };
  };

  public query ({ caller }) func getAllProducts() : async [DigitalProduct] {
    products.values().toArray();
  };
};
