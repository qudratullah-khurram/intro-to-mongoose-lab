const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');
const prompt = require('prompt-sync')({ sigint: true });
const Customer = require('./models/planner.js');

const menu = async () => {
  console.log("*** Welcome to CRM ***");
  console.log ("\nWhat would you like to do?")

  let choice = "";
  while (choice !== "5") {
    console.log("\n1. Create Customer");
    console.log("2. View Customers");
    console.log("3. Update Customer");
    console.log("4. Delete Customer");
    console.log("5. Quit");

    choice = prompt("Enter your choice (1-5): ");

    switch (choice) {
      case "1":
        const name = prompt("Enter customer name: ");
        const age = Number(prompt("Enter customer age: "));
        const newCustomer = await Customer.create({ name, age });
        console.log("Customer created:", newCustomer);
        break;

      case "2":
        const customers = await Customer.find();
        console.log("Below is a list of customers:\n");
        customers.forEach(c => console.log(`ID: ${c._id}, Name: ${c.name}, Age: ${c.age}`));
        break;

      case "3":

  const allCustomers = await Customer.find();
  console.log("\nBelow is a list of customers:\n");
  allCustomers.forEach(c => {
    console.log(`id: ${c._id} -- Name: ${c.name}, Age: ${c.age}`);
  });

 
  const updateId = prompt("\nCopy and paste the id of the customer you would like to update here: ");

  const newName = prompt("What is the customer's new name? ");
  const newAge = Number(prompt("What is the customer's new age? "));


  const updatedCustomer = await Customer.findByIdAndUpdate(
    updateId,
    { name: newName, age: newAge },
    { new: true }
  );

 
  if (!updatedCustomer) {
    console.log("No customer found with that ID.");
  } else {
    console.log("Updated customer:", updatedCustomer);
  }
  break;


      case "4":
        const deleteId = prompt("Enter the ID of the customer to delete: ");
        await Customer.findByIdAndDelete(deleteId);
        console.log("Customer deleted.");
        break;

      case "5":
        console.log("Goodbye!");
        process.exit(0);

      default:
        console.log("Invalid choice. Try again.");
    }
  }
};

const connect = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Only now run the menu
    await menu();

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    process.exit();
  } catch (err) {
    console.error('Error connecting to MongoDB:', err);
  }
};

connect();
