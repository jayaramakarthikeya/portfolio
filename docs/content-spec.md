# Content spec: robotics × learning × inference

Implements map #3 (children #4–#11) on branch `content/reposition-profile`.
Vocabulary follows `GLOSSARY.md`. Status: **implemented, awaiting user approval**.

## Structure

- Home (`/`): Header/About → links → experience → highlights. No Projects on the home page, not even titles.
- Projects page (`/projects`): listed like `/blog`, same `/` search and `ctrl/⌘ j`/`k` or `↑`/`↓` navigation. Search matches title and tags; Enter opens the selected Project's link in a new tab.
- Navbar: `[h] home  [p] projects  [b] blog`; key `p` goes to `/projects`.
- Visual design unchanged (theme, scramble header, layout); responsive tweaks only (see "Responsive" below). Blog posts untouched.

## Header / About

- Name: Karthikeya Jayarama (scramble text, unchanged)
- Location: Campbell, California
- Role: Software Engineer @ Algorized
- About:

> I'm a software engineer at Algorized, working where robotics, machine learning and inference meet: taking models that learn from the real world and making them run reliably on real machines. Along the way I've worked on end-to-end driving and GNSS + IMU localization at the Autoware Foundation, learned vehicle dynamics and built the software for a prize-winning autonomous go-kart at the Safe Autonomy Lab, and built radio network simulation and SoC diagnostic tooling at Banyan Intelligence. I studied robotics at the University of Pennsylvania. Off the clock I travel, mostly to test my own localization without GPS.

No job-seeker text. The "video games / comedy" line is gone.

## links

email (`mailto:hey@jkarthik.com`) · github · linkedin. No CV link and no other profiles yet (see open questions).

## experience

| Employer | Role | Period | Description | Link | Media |
|---|---|---|---|---|---|
| Algorized | Software Engineer | (not shown, unverified) | Software engineering at Algorized in Campbell, California. | https://www.algorized.com/ | none |
| The Autoware Foundation | Robotics Software Engineer | May 2024 – Present | Scaling end-to-end driving with bird's-eye-view perception, and improving localization with GNSS + IMU fusion in the open-source Autoware stack. | Drive demo video | `/images/autoware/eve.gif` |
| Safe Autonomy Lab | Research Assistant | Jan 2024 – May 2024 | Learned vehicle dynamics with the Koopman operator framework, and built trajectory planning and the full software stack for an autonomous go-kart that took 1st place at the autonomous go-kart competition at Purdue, ahead of UC Berkeley, UCSD and UMich. | LinkedIn post | `/images/penn/gokart.gif` |
| Banyan Intelligence | Software Engineer | Jun 2022 – May 2023 | Built a distributed Radio Access Network simulation pipeline to 3GPP standards that secured a deal with a $2.8 billion company, and a diagnostic tool for a Qualcomm SoC that secured $1.2 million in funding. | FSID IISc incubatee page | `/images/bi/bi.png` |

Removed: Centre for Robotics, Automation and Intelligent Systems (CRAIS) perception engineer.

## highlights

Plain list, each line linked to its evidence:

1. 1st place, autonomous go-kart competition at Purdue, ahead of UC Berkeley, UCSD and UMich. → LinkedIn post (activity 7203382940477575170)
2. Built the 3GPP Radio Access Network simulator that secured Banyan Intelligence a deal with a $2.8 billion company. → FSID IISc incubatee page
3. Built a Qualcomm SoC diagnostic tool that secured $1.2 million in funding. → FSID IISc incubatee page

The go-kart win appears in both the Safe Autonomy entry (kept as a fact) and Highlights (as proof). The tinySD3 FID result (423 → 174) and the DDP 75% training speedup stay on `/projects` only: listing them on the home page would surface Projects there, and tinySD3 has no public evidence link.

## Projects page

Row format (default for #7): lowercase title (links out, new tab) · tags on the right on desktop / below on mobile · one-line description underneath. No thumbnails, no detail pages, no dates (matches the blog's text-only look). Images stay in `public/` unused.

Order and copy:

1. **stereo-vo**: Stereo visual odometry with a sliding-window bundle adjustment backend that refines keyframe and landmark poses, and Lucas-Kanade optical-flow tracking running at under 0.02 s per frame. *visual odometry • bundle adjustment • g2o • optical flow*
2. **F1tenth Racing**: Full autonomy stack for a 1/10-scale race car: perception, particle-filter localization, RRT planning and control on a Jetson NX with a Hokuyo 2D lidar and ROS 2. *motion planning • rrt • particle filter • ros 2 • jetson*
3. **seg-distributed**: Distributed Data Parallel training for semantic segmentation on 4 NVIDIA A30 GPUs: 75% faster than single-GPU mixed-precision training. *distributed training • cuda • aws • segmentation*
4. **tinySD3**: A diffusion transformer that samples in the latent space of a pretrained patch VAE, improving FID on CelebA from 423 to 174. *diffusion transformer • patch vae • generative models* (no link; there was none before)
5. **humanoid SLAM**: Particle-filter SLAM fusing IMU and 2D lidar from a THOR-OP humanoid robot to build an occupancy grid map of an indoor environment. *slam • particle filter • state estimation*
6. **quad-UKF**: Quaternion-based Unscented Kalman Filter that tracks 3D orientation from IMU data, validated against motion-capture ground truth. *ukf • sensor fusion • imu calibration*
7. **plant-terrain-robo**: Digital twin of a coffee plantation in Blender and Gazebo, with elevation mapping that gives the planner a better picture of the terrain. *digital twin • elevation mapping • gazebo • ros 1*

### Keep / drop (#6 default)

| Project | Decision | Reason |
|---|---|---|
| stereo-vo | keep | Robotics perception with a concrete real-time inference number. |
| F1tenth Racing | keep | Full robotics autonomy stack on embedded hardware. |
| seg-distributed | keep | Learning at scale; concrete 75% speedup. |
| tinySD3 | keep | Learning (generative models) with a concrete FID result. |
| humanoid SLAM | keep | Robotics state estimation and mapping on real robot data. |
| quad-UKF | keep | Robotics sensor fusion validated against mocap ground truth. |
| plant-terrain-robo | keep | Robotics simulation / digital twin for planning. |
| paint-anything | drop | Neural style transfer for art; outside the Positioning (user decision). |
| YOLO | drop | From-scratch YOLOv1 reimplementation with a weak result (mAP 0.41); reads as coursework, and perception is already covered by stereo-vo and F1tenth. |
| SOLO | drop | Vague description with no result ("optimized SOLO pipeline"); reads as coursework. |

Copy edits: fixed typos ("occupancy grip map", "Acomplished"), normalised tense, no new facts. The plant-terrain line no longer says "optimal input to planner" (unmeasured claim).

## Metadata / OG

- Root: title `Karthikeya Jayarama` (template `%s | Karthikeya Jayarama`), `metadataBase` `https://jkarthik.com`, description: "Software engineer working across robotics, machine learning and inference. Software Engineer at Algorized in Campbell, California." Same for OpenGraph and Twitter.
- `/og/home` route restored (was commented out): `* jkarthik • <title>` plus a "robotics × learning × inference" subtitle. The avatar image (which pointed to `jkarthik.dev`) was removed.
- `/blog` description: "Notes on robotics, machine learning and inference." OG URL is now relative instead of `localhost`.
- `/projects` has its own title, description and OG.

## Responsive

Tailwind breakpoints only, no new dependencies: the navbar wraps and hides "press:" below `sm`; headings go from 3xl/xl on mobile to 4xl/2xl at `sm`; experience items stack image over text on mobile and sit side by side from `sm`; rows and paragraphs use `min-w-0 break-words`; the links row wraps; container padding is `px-4 sm:px-6 lg:px-8`. The blog/projects keyboard hint was already `hidden sm:block`.

## Defaults chosen for open questions

- **#4 LinkedIn capture**: not done. Browser tools weren't available, and LinkedIn blocks plain fetches. Nothing was taken from LinkedIn.
- **Algorized**: role and location only, plus a generic one-line description. The period is not shown because the start date couldn't be verified. **Needs user input**: start date and a one-line public description.
- **#5 off-LinkedIn achievements**: unknown. **Pending user input.** Highlights currently use only facts already on the site.
- **#6** keep/drop as above. **#7** text rows without thumbnails, outbound links only, blog search/navigation reused.
- **#9** the go-kart win is in both Experience and Highlights. Autoware keeps "May 2024 – Present" as on the old site. **Confirm**: is the Autoware role still current alongside Algorized?
- **#10** three Highlights as a plain linked list.
- **Fog**: no CV link and no extra profiles (Scholar/X/HF) on the links row until the LinkedIn data is in.
