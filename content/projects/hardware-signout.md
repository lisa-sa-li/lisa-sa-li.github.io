---
title: Hackathon Hardware Sign Out System
date: April 2020
year: 2020
category: ui-ux
image: /Assets/Images/Projects/Hardware/hardware-main1.jpg
hoverImage: /Assets/Images/Projects/HoverImg/Hardware.jpg
hoverPosition: top right
order: 1
featured: 1
---

## View My Prototype

:::links
- [Desktop](https://www.figma.com/proto/1bYQy6ioaZwxPD9w6D47jW/Hardware-signout-site?node-id=810%3A10548&viewport=242%2C327%2C0.02515229769051075&scaling=min-zoom)
:::

## Background

I had the honor of being the lead director of MakeUofT 2020, a hardware hackathon (“makeathon”) at the University of Toronto. We hosted 300 students over a weekend and provided these hackers with 5000+ items of hardware, as well as mentors and workshops to help them use it. After working with MakeUofT for the last 2 years, I saw the inefficient way we distributed hardware, and I wanted to fix it.

## The Problem

We used a standard system in the hackathon industry to allow hackers to sign out hardware. I knew it was no longer sustainable for us to use the product as we plan on expanding our hardware inventory and the number of attendees every year.

These were the initial issues we noticed with the hardware signout process:

- Up to 2+ hour wait during the initial rush
- Participants making unreasonable requests
  - “I need 5 webcams!”
- Unable to update the database on the fly on the standard hackathon system we were using

These issues affected both the hackers and the Tech Team, which is our in-club group of students trained to mentor hackers on various software and hardware pieces. During the event, they are in charge of packing the hardware orders and providing mentorship.

The hacker and the Tech Team were the main stakeholders. Secondary stakeholders consisted of the organizing team as well as the university. After I conducted research with both the hackers and Tech Team members, I gained a lot of insight on the specific causes of the above pain points.

::section{image="/Assets/Images/Projects/Hardware/hardware-main2.jpg"}

## Research

I wanted to gauge how the hardware signout experience impacted the hacker’s overall experience at MakeUofT. The initial hardware rush is one of the landmark moments of the event. As well, we want positive experiences by hackers so they can spread the word and allow our event to grow every year.

I conducted one-on-one interviews with each person and asked them:

1. Describe your experience signing out and picking up hardware the day-of
2. Were there any steps in the process you felt were unnecessary?
3. Were there any steps you felt were missing?
4. Did this experience bring a positive or negative experience for you?
5. How has this experience impacted your overall experience at MakeUofT?

From this, I sorted the issues and comments my interviewees brought up, split by the hacker experience and tech team experience.

Hacker Side

- Long wait times cut into limited hacking time
- Splits up team as one waits in line and the others brainstorm
- Less inclined to listen to the opening ceremonies - want to get into line ASAP
- False sense of certainty that they'll get all they ask for
- Frustration of experience negatively affects their thought about MakeUofT

Tech Team Side

- Teams requesting more hardware than they actually need
- Need to add new components to the database on the fly
- System allowed individuals to sign out hardware - made returns harder and longer
- Needed to track broken and lost items

With this, I generated a user persona for each stakeholder.

![](/Assets/Images/Projects/Hardware/hardware-1.jpg)

## Goal

Shorten the time of the initial hardware rush as much as possible while still providing teams with a reasonable amount of hardware.

::section{image="/Assets/Images/Projects/Hardware/hardware-main7.jpg"}

## Outcome

Time was the most valuable to all parties. I knew that the underlying issue was with our hardware flow. No amount of additional technical tools and resources could speed up the process if everyone ordered right as hacking began. Step one was to redesign our hardware pickup flow.

::image[]{src="/Assets/Images/Projects/Hardware/hardware-2.jpg" size="wide"}

My first idea was what I called the “Fast Food Flow”. It feels like the experience one has at McDonald’s. They go up to the cashier, the cashier enters info onto their interface, and once the order is complete in the back, the customer picks it up.

::image[]{src="/Assets/Images/Projects/Hardware/hardware-3.jpg" size="wide"}

After consulting with both the tech team and the web development team, the following pros and cons were decided upon

Pros

- Encourages hackers to arrive earlier due to first-come-first-serve system
- Tech team becomes the “middle-man” to reject outlandish orders before they’re made
- More time for tech team to package orders
- Simpler code architecture

Cons

- Rejecting outlandish orders is due to human error and subjectiveness
- Hacker has no front-end to view their checked out items

My second, and final, idea was what I called the “eCommerce Flow”. Both sides have a front end. The hacker is able to view inventory on the site and add to their cart. The tech team then views orders, and is able to reject and accept parts of orders.

::image[]{src="/Assets/Images/Projects/Hardware/hardware-4.jpg" size="wide"}

Pros

- 12AM drop sets an even playing field
- Hard-coded restraints to prevent hogging hardware and outlandish requests

Cons

- Complex code architecture

::section{image="/Assets/Images/Projects/Hardware/hardware-main5.jpg"}

Ultimately, it was the web team that pushed for the eCommerce Flow. Despite the fact that there was a lot more work for them, they wanted to put in the work at the beginning so we could use the product for years to come.

The final design aimed to alleviate all the issues that we faced in the last 2 years. The hacker flow was aimed to give participants sufficient time to check out a fair amount of hardware. The admin side aimed to condense all the tasks our team had to do onto one page so that more time could be spent packaging hardware.

::image[]{src="/Assets/Images/Projects/Hardware/hardware-5.jpg" size="wide"}

I decided to make my wireframes the final product! It made sense as we planned on making the site open source, and branding is very specific and important for hackathons. The site was designed with Material-UI elements, as we used React to develop the front-end and Django template for the backend. This allowed us to set variables that those forking our website could alter. Sass was used to control colors, fonts, and sizes. Material UI allows for even finer design details, such as button styles, shadows, and much more.

::image[]{src="/Assets/Images/Projects/Hardware/hardware-6.jpg" size="wide"}

::section{image="/Assets/Images/Projects/Hardware/hardware-main4.jpg"}

## Hacker Flow

Below is the typical flow that the hacker will go through once they create an account.

1. Land on dashboard
2. Join a team using a team code shared by a team member
3. View the inventory page and add an Arduino to their team’s cart
4. Check out the items in their team’s cart
5. Get redirected to the dashboard, where they see their order is pending
6. Get notified that Tech Team has completed their order along with the granted quantity per item
7. Once they pick up their order at the Tech Station, their items will be moved to the “Checked out items” table
8. When they go back to the Tech Station to return their order, their items will be moved to the “Returned items” table

::video{src="/Assets/Images/Projects/Hardware/Videos/Hacker Flow Final.mov"}

::section{image="/Assets/Images/Projects/Hardware/hardware-main8.jpg"}

## Problem 1: Check out limits on hardware

I aimed to achieve the following to solve the issues we currently faced:

- Limits amount of specific hardware someone could check out
- Set a fair playing ground amongst hackers
- Increase ratio of orders that will get approved

My first design iterations tried to use color coding to indicate limits on groups of or individual hardware. Items with predetermined limits had a colored bulb next to their name. The meaning of the color is indicated by a legend on the inventory page, and also written under the “Constraints” section on the product overview card.

![](/Assets/Images/Projects/Hardware/hardware-7.jpg)

In my initial user test, 100% of users found the color coding and legend to be confusing. 60% did not connect the association of the color to the legend at all. I decided to scrap this idea and instead focus on the “Tags” heading I placed on the card.

In the new design, “Tags” were renamed to “Categories”. Items with certain limits on them will be under a category such as “MCU_limit_3”. Categories can also be filtered on the inventory page for a quicker glimpse of what a team is able to check out.

![](/Assets/Images/Projects/Hardware/hardware-8.jpg)

In the video below, you can see the flow for checking out the Arduino again. Note that the Arduino has 2 constraints: “Max 1 of this item” and “Max 3 of items under the category ‘MCU_limit_3’”. The quantity dropdown will only show quantities that the team is allowed to check out. In this case, the team has not checked out an Arduino yet and so the dropdown only allows them to select a quantity of 1.

::video{src="/Assets/Images/Projects/Hardware/Videos/Hacker Item Limit.mov" label="Checking out an item with limits" labelSize="small"}

On the Tech Team side, I still wanted to give them an ability to reject items within an order that may be within the item limits we set. In the video below, I’ll take you through the flow of how Tech Team views orders in its queue and fulfills them.

1. Go from landing to the Order page
2. View their first pending order for Team 3
3. Find the team’s order under the “Requested items” table
4. Check the requested quantity per item in the table
5. Indicate how many items they will grant to the team
   - There is a shortcut button to grant none
   - There is a drop down for Tech Team to give a lesser quantity than desired
   - There is a “Cancel Order” button to cancel the entire order
6. Press the “Complete Order” button once they package all the items.

::video{src="/Assets/Images/Projects/Hardware/Videos/Admin Pending Order.mov" label="Flow of fulfilling hardware order" labelSize="small"}

::section{image="/Assets/Images/Projects/Hardware/hardware-main9.jpg"}

## Problem 2: Handling broken/lost items

This was something that the current system does not handle. I aimed to achieve the following:

- Help Tech Team to keep track of inventory - before, during, and after event
- Want to gain insight on items broken frequently to prepare for future years

I gave the hackers the ability to self report broken or lost items. The video below follows the flow to self report:

1. For each item they checked out, they can report that item by clicking the “Report Broken/Lost” button on the same row.
2. It leads them to a form where they fill out information about the incidence
3. After submitting the form, the item(s) in question are moved to a “Reported broken/lost item” table
4. They are notified to visit the Tech Station in order to resolve the issue

::video{src="/Assets/Images/Projects/Hardware/Videos/Hacker Broken.mov" label="Hacker self reporting broken item" labelSize="small"}

On Tech Team’s end:

1. They get notified when a form is submitted
2. They can view the team’s page to see which items were reported
3. They’re able to read the report
4. Once the team arrives to the Tech Station, Tech Team must fill out another form confirming the quantity and condition of the item

::video{src="/Assets/Images/Projects/Hardware/Videos/Admin Confirm Broken.mov" label="Tech Team confirming and resolving broken item issue" labelSize="small"}

During user testing, testers pointed out that we can’t always trust people to self report. Additionally, members of Tech Team may have a keener eye in detecting damaged items.

To resolve this, I added one final layer to confirming the condition of every item. When teams return their items, Tech Team can indicate the item's condition, either “Good”, “Heavily used” or “Not sure if it works”. The condition is set to “Good” as default but is able to be changed by discretion of the Tech Team member who is handling the return.

In the flow below:

1. Team 3 comes to the Tech Station to return their items
2. Tech Team find their team page
3. Tech Team selects the quantity of each item Team 3 is returning
   - Here, Tech Team is able to change the condition of the item being returned
4. The return goes through

::video{src="/Assets/Images/Projects/Hardware/Videos/Admin Broken Check.mov" label="Tech Team confirming returned items" labelSize="small"}

In my final usability test, Tech Team was pleased and confident that we will be able to flag a majority of broken items using this system.

::section{image="/Assets/Images/Projects/Hardware/hardware-main10.jpg"}

## Extra Site Features

I envisioned this site to be a hub overlooking the entire hackathon. I wanted live insight on all the data we have. I wanted to create a graph of where items are and where they were. I added a couple of features on this website to provide more insight.

First, I wanted to track the history of those who checked out each item. This creates a breadcrumb trail of how the item was passed along. Second, I created a reports page which summarizes the data insights I was interested in collecting. The top of the Reports page primarily focuses on items that were reported broken or lost, as well as the reasons for it happening. There is further insight on an item level. There is a breakdown of the conditions and reasons that hackers submitted on their form. The bottom of the Reports page provides graphs that highlight numbers over time, such as components checked out over time. I see these resources being beneficial as it gives us greater control to manage the event.

::video{src="/Assets/Images/Projects/Hardware/Videos/Insights Final.mov" label="Tech Team insights" labelSize="small"}

::section{image="/Assets/Images/Projects/Hardware/hardware-main3.jpg"}

## Site Development

I finished the designs in late April and the team was dedicated to spending the rest of the year developing the site, with myself personally contributing to front end development. While we started developing the site, I made minor edits to the design, either helping make a developer’s work easier or because through development I realized small flaws in the design.

One flaw I discovered was on the inventory page which I myself was developing. My design featured the filter on a sticky card next to the items. However, I discovered that if the card exceeded the height of the screen, an area of the card would be hidden below the screen. I revised page design in which the filter takes up a full height on the screen and the cart is scrollable if there is overflow.

Old inventory filter

![](/Assets/Images/Projects/Hardware/hardware-9.jpg)

::video{src="/Assets/Images/Projects/Hardware/Videos/Filter change.mov" label="Updated inventory filter (in production)" labelSize="small"}

One change I made specifically to make the developer’s life easier was the modifying the text structure of the product overview card. My initial design was in a two-column grid system in order to condense the information on the card. As development began, I realized that this design isn't fully responsive as it may look too squished on smaller screens. And although the difference in work wasn't too big, I didn't want the developer to set up the grid. I then revised the design such that all the text was in one column. I ended up preferring this layout because the addition of white space made it easier to take in all the information on the card.

![](/Assets/Images/Projects/Hardware/hardware-10.jpg)
