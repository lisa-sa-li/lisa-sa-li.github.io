---
title: Bicycle Parking Facilities on Campus
listTitle: "Proposal: New Bike Racks for U of T"
date: November - December 2017
year: 2017
category: engineering
image: /Assets/Images/Projects/bike/bike-main.jpg
hoverImage: /Assets/Images/Projects/HoverImg/Bike.jpg
hoverPosition: center
order: 13
---

Continuing from my team's :u[[blackboard RFP](/projects/blackboard)], my team and I were tasked with taking on another RFP and making a proposal. The RFP we chose tackled campus bike theft, a predominant issue as there were 66 bike thefts in 2016, despite several initiatives taken by the school and the city. My team and I decided to focus heavily on **durability** and **usability** with our high level objectives being:

1. Reduce the amount of thefts of any kind by securing more parts of the bike
2. Make sure the Campus Police is alerted whenever a theft occurs

We came up with the following metrics that we thought could best analyze each respective lock against their counterparts.

1. Number of exposed bike parts
2. Number of alarm triggers
3. Time taken to contact Campus Police
4. Number of ways the system can be broken
5. Site area taken up per bike lock
6. Number of dimensional restrictions caused by the system (a dimensional restriction being when a bike cannot fit into the system due to its irregular shape)
7. Ratio of number of parts secured to time needed to lock it, measured in seconds

**The Retractable Chain Bike Station**, a device of our own creation was deemed the best of the alternatives through testing and evaluation of the metrics, and was our final proposal.

## Engineering Design Decisions

- A retractable chain similar to that of a seat belt, with a retractor that gets triggered by the movement of the chain and a pretensioner that helps hold the chain in place.
  - Can fit around different sized bikes and protect each and every part
  - When the chain is released, it will respool itself, and tighten around the bike
  - Locks into place in a slot behind it
- A security system that gets triggered whenever the chain is cut or when the lock is broken.
  - A silent alarm is sent to Campus Police.
  - A loud siren goes off to alert bystanders of the thief's presence.
  - Due to the seat belt mechanism, when the chain is cut it will completely retract causing the system's alarms to trigger
- After some research on chains and the ways they can be broken or cut, a hardened steel chain with a diameter of 16 mm was chosen as it is big enough that it cannot easily be cut by any manual bolt croppers and hacksaws but still fit through small openings in the bike.
- Presto-card-activated for locking and unlocking the system.
  - Makes the bike lock system available to the public.
  - Gives the school the ability to charge non-students, or even students, a small fee to use the system.

## Prototypes

Our **scaled prototype** was mainly made out of tape and Lego and effectively demonstrated our device; I remember my TA being so impressed that he asked why didn't the device already exist. Our **graphical prototype** accurately portrayed what we envisioned the device to look like. Our **mathematical prototype** compared the time it took to lock the bikes of our device and other alternatives. An actual bike was used to prototype the time needed. Simulations of all 4 alternatives were created and 3 trials were timed. The final times used in the ratio was the average of the 3, then rounded to the nearest second. The prototypes gave a fair estimation to the time it took to lock a bike for each alternative.

![](/Assets/Images/Projects/bike/metric-table.png)

At the time, this report was perhaps my most difficult project. After applying all the knowledge I learned from my engineering design course, I came out of it fully understanding all that I was taught and was able to see how my professors structured the course to teach us these concepts.

:::links
- [Read My Report](/Assets/Images/Projects/bike/bike.pdf "Lisa Li - Bicycle Parking Facilities on Campus Report")
:::
