export type Project = {
  slug: string
  title: string
  description: string
  tags: string[]
  href?: string
  image: string
}

// Ordered robotics → learning → inference, strongest first.
// Shown only on /projects, never on the home page.
export const projects: Project[] = [
  {
    slug: "stereo-vo",
    image: "/images/projects/stereo-vo2.gif",
    title: "stereo-vo",
    description:
      "Stereo visual odometry with a sliding-window bundle adjustment backend that refines keyframe and landmark poses, and Lucas-Kanade optical-flow tracking running at under 0.02 s per frame.",
    tags: ["visual odometry", "bundle adjustment", "g2o", "optical flow"],
    href: "https://github.com/jayaramakarthikeya/stereo_slam",
  },
  {
    slug: "f1tenth-racing",
    image: "/images/projects/f1tenth.gif",
    title: "F1tenth Racing",
    description:
      "Full autonomy stack for a 1/10-scale race car: perception, particle-filter localization, RRT planning and control on a Jetson NX with a Hokuyo 2D lidar and ROS 2.",
    tags: ["motion planning", "rrt", "particle filter", "ros 2", "jetson"],
    href: "https://drive.google.com/file/d/1nya9irF75gcDkt4mYcmh5Bd1g2l98XH2/view?usp=sharing",
  },
  {
    slug: "seg-distributed",
    image: "/images/projects/seg_dst.png",
    title: "seg-distributed",
    description:
      "Distributed Data Parallel training for semantic segmentation on 4 NVIDIA A30 GPUs: 75% faster than single-GPU mixed-precision training.",
    tags: ["distributed training", "cuda", "aws", "segmentation"],
    href: "https://github.com/jayaramakarthikeya/segmentation_distributed",
  },
  {
    slug: "tinysd3",
    image: "/images/projects/celeba_large.gif",
    title: "tinySD3",
    description:
      "A diffusion transformer that samples in the latent space of a pretrained patch VAE, improving FID on CelebA from 423 to 174.",
    tags: ["diffusion transformer", "patch vae", "generative models"],
  },
  {
    slug: "humanoid-slam",
    image: "/images/projects/slam.gif",
    title: "humanoid SLAM",
    description:
      "Particle-filter SLAM fusing IMU and 2D lidar from a THOR-OP humanoid robot to build an occupancy grid map of an indoor environment.",
    tags: ["slam", "particle filter", "state estimation"],
    href: "https://github.com/jayaramakarthikeya/humanoid_SLAM",
  },
  {
    slug: "quad-ukf",
    image: "/images/projects/quad_ukf.gif",
    title: "quad-UKF",
    description:
      "Quaternion-based Unscented Kalman Filter that tracks 3D orientation from IMU data, validated against motion-capture ground truth.",
    tags: ["ukf", "sensor fusion", "imu calibration"],
    href: "https://github.com/jayaramakarthikeya/quadEKF",
  },
  {
    slug: "plant-terrain-robo",
    image: "/images/projects/terrain.png",
    title: "plant-terrain-robo",
    description:
      "Digital twin of a coffee plantation in Blender and Gazebo, with elevation mapping that gives the planner a better picture of the terrain.",
    tags: ["digital twin", "elevation mapping", "gazebo", "ros 1"],
    href: "https://github.com/jayaramakarthikeya/Jackal_MPC",
  },
]
