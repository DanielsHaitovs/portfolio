---
title: "Making an animated series with Blender and a local image-to-3D model"
description: An animated YouTube series built in Blender with Python scripts, with a local image-to-3D model in ComfyUI that turns reference views into 3D models, and what the same pipeline habits do for 3D that they do for software.
date: 2026-12-19
period: December 2026
tags: Own product, Blender, Python, AI, ComfyUI, 3D
---

Not everything I build is a store or a payment system. One of my own projects is an animated series for YouTube. I make it in Blender, with Python scripts for the repetitive work and a local AI model that turns drawings into 3D models.

It looks like a different world from e-commerce. The way of working turned out to be the same.

## What exists

- **7 main characters and 6 extras,** each with a rig and face controls.
- **23 sets,** plus props.
- **Clips rendered at 1080p.**
- **Python scripts** inside Blender for the work that repeats.
- **An image-to-3D model,** Pixal3D, running locally in ComfyUI on a 12 GB graphics card. It turns reference views of a character or an object into a 3D model.

## From a drawing to a character that moves

The route from a drawing to a character that can act has six steps:

1. **Reference views.** Drawings of the same thing from fixed angles.
2. **Image to 3D.** The model turns those views into a first 3D mesh.
3. **Clean-up in Blender.** The mesh is checked and fixed, scaled to match the others and given its materials.
4. **Rig and face controls.** A skeleton to pose the body, and controls for the face, so the character can act.
5. **Sets and props.** The places where scenes happen.
6. **Render.** Clips come out at 1080p.

## What the AI does, and what it doesn't

The image-to-3D step takes over the slowest part of modelling by hand: getting from nothing to a shape with the right proportions.

It doesn't give a finished character. A generated mesh is a starting point:

- **The surface isn't built for movement.** A mesh that looks right standing still can fold badly at an elbow or a mouth. The parts that bend usually need rework.
- **Style doesn't stay consistent by itself.** Thirteen characters only look like one series if their references were drawn to the same rules and the results are corrected towards each other.
- **Someone has to say no.** Some results are simply wrong, and the fastest fix is a better reference and another run.

That's the same split I use in software: the AI produces a first version quickly, and a person with judgment decides what's good enough.

## Why local

The model runs on my own machine, on a graphics card with 12 GB of memory.

- **No price per attempt.** Trying a reference five times costs electricity, so trying is free enough to do properly.
- **Repeatable.** A ComfyUI workflow is a saved graph of steps. The same workflow with the same input can be run again next month.
- **Nothing leaves the machine.** Characters that aren't published yet stay private.

## Scripts for everything that repeats

Blender can be driven with Python, and a series is full of repetition. With 13 characters and 23 sets, anything done by hand is done dozens of times, and done slightly differently each time.

So the repeated steps belong in scripts:

- **Importing and naming.** Every new model gets the same names for its parts, so everything after it can rely on them.
- **Scene setup.** The same camera, light and render settings for every clip, taken from one place.
- **Batch rendering.** A list of shots rendered one after another, without anyone sitting there.

A script is also a record. It says exactly how a thing was made, which no amount of clicking can.

## What it has to do with client work

Quite a lot:

- **A pipeline beats heroics.** Fixed steps with fixed names, whether it's an order going to production or a drawing becoming a character.
- **Automate what repeats, by the third time.**
- **AI for the first version, a person for the last word.**
- **Keep it repeatable.** What can't be run again can't be fixed properly.

If you have a process with a lot of repeated manual steps, in content, data or anything else, send me the steps and I'll tell you which ones a script or a model could take over.
