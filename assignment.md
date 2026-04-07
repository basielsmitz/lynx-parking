For the technical aspect of this interview we would like you to build us a small React application.

Please spend no more than three hours on this. Don’t worry if you can’t finish everything in that time, the purpose of this test is to see if you grasp basic front-end development concepts. Focus on the functionality first, the look and the feel of the app are secondary (but not unimportant).

##Problem

The Lynx offices in Ghent are on the Kouter, underneath the Kouter there is a parking garage. Some of our colleagues drive to work with their car, and some have been complaining that they have no way of knowing whether there is still parking space available before arriving at the office, and that if the parking is full, they lose a lot of time finding somewhere else to park.

##Solution

As you may or may not know, the city of Ghent provides a lot of interesting information through it’s open data portal. This also includes real time data of the available parking spaces in Ghent’s several parking structures.

So to help your future colleagues we would like you to build a small web app that shows us how many spaces are available in the parking garages in Ghent.

###User flow

The first time the user visits the app, they will be asked to make an “account”. Provide a form where the user is asked to enter their first name, last name, license plate and the make and model of their car. We would like this data to persist when refreshing the page, and that this form is no longer shown if we detect that the user has already filled it out on this device.

We also want the user to be able to change these details at will through a little profile page, or to remove their data all together.

After filling out this form, the user will be presented with an overview of all the parking structures in Ghent, we want to be able to easily see:

the name of the structure
whether it is open or closed
the number of available spaces
the address
We also want the user to be able to sort the parking structures ascending or descending according to name or free parking spaces. We also want the user to be able to search for a parking structure by name. For bonus points you can also add the option for the user to set a favorite parking structure which will always be shown at the top of the list.

When the user clicks on a parking structure we want the user to see the details for the selected parking structure:

* the name
* the description
* the opening hours
* link to the website
* who operates the parking structure
* what category it is (inside or outside the Low Emission Zone)
* what type of parking it is
* for bonus points: show where it is on an embedded google map
* Bonus points are not required, please only add these if you have done everything else, still have time left and you want to do it.

