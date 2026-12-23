window.RENDERMARK_DATA = {
  "methods": [
    {
      "key": "unified",
      "name": "RenderMark"
    },
    {
      "key": "legacy",
      "name": "RM-Global"
    },
    {
      "key": "trustmark_q",
      "name": "TrustMark-Q"
    },
    {
      "key": "pixelseal",
      "name": "PixelSeal"
    },
    {
      "key": "videoseal",
      "name": "VideoSeal"
    },
    {
      "key": "dwtdctsvd",
      "name": "DWT-DCT-SVD"
    },
    {
      "key": "rivagan",
      "name": "RivaGAN"
    }
  ],
  "hero_scenes": [
    {
      "id": "bright_editorial",
      "scene": "frontier/gpt_01_climate_orbit",
      "title": "Swiss Editorial \u00b7 A Warming World",
      "engine": "HTML / SVG / JS",
      "frame": 120,
      "roi": [
        680,
        120,
        320,
        180
      ],
      "default_loupe": [
        0.64,
        0.42
      ],
      "route": "object_zero_mean",
      "metrics": {
        "unified": {
          "psnr": 51.23,
          "flat_var": 0.0,
          "bg_dtlab": 0.009033,
          "bg_max_abs": 2
        },
        "videoseal": {
          "psnr": 49.1,
          "flat_var": 0.02576,
          "bg_dtlab": 0.136856,
          "bg_max_abs": 6
        },
        "pixelseal": {
          "psnr": 51.16,
          "flat_var": 0.02617,
          "bg_dtlab": 0.047348,
          "bg_max_abs": 6
        },
        "trustmark_q": {
          "psnr": 45.01,
          "flat_var": 0.12015,
          "bg_dtlab": 0.679513,
          "bg_max_abs": 17
        }
      }
    },
    {
      "id": "calibre_3d",
      "scene": "frontier/demo4_optical_calibre_en",
      "title": "Luxury 3D \u00b7 Optical Calibre 32",
      "engine": "Blender 3D / EEVEE",
      "frame": 288,
      "roi": [
        460,
        140,
        360,
        200
      ],
      "default_loupe": [
        0.5,
        0.44
      ],
      "route": "global_zero_grain",
      "metrics": {
        "unified": {
          "psnr": 47.06,
          "flat_var": 0.0,
          "bg_dtlab": 0.715673,
          "bg_max_abs": 2
        },
        "videoseal": {
          "psnr": 47.01,
          "flat_var": 0.30685,
          "bg_dtlab": 0.000101,
          "bg_max_abs": 4
        },
        "pixelseal": {
          "psnr": 45.41,
          "flat_var": 0.70421,
          "bg_dtlab": 0.000115,
          "bg_max_abs": 4
        },
        "trustmark_q": {
          "psnr": 42.47,
          "flat_var": 0.74306,
          "bg_dtlab": 0.000317,
          "bg_max_abs": 25
        }
      }
    },
    {
      "id": "manim_eigen",
      "scene": "frontier/gpt_04_manim_eigen_shear",
      "title": "Black Manim \u00b7 Eigenvectors Shear",
      "engine": "Manim / Cairo",
      "frame": 120,
      "roi": [
        820,
        160,
        320,
        180
      ],
      "default_loupe": [
        0.74,
        0.36
      ],
      "route": "object_zero_mean",
      "metrics": {
        "unified": {
          "psnr": 53.19,
          "flat_var": 0.0,
          "bg_dtlab": 0.0,
          "bg_max_abs": 1
        },
        "videoseal": {
          "psnr": 46.69,
          "flat_var": 0.05424,
          "bg_dtlab": 0.359493,
          "bg_max_abs": 6
        },
        "pixelseal": {
          "psnr": 44.43,
          "flat_var": 0.05849,
          "bg_dtlab": 0.831068,
          "bg_max_abs": 6
        },
        "trustmark_q": {
          "psnr": 40.9,
          "flat_var": 0.20434,
          "bg_dtlab": 0.418209,
          "bg_max_abs": 15
        }
      }
    }
  ],
  "arena": {
    "editorial_compute": {
      "id": "editorial_compute",
      "scene": "frontier/gemini_01_editorial_compute",
      "title": "Editorial Compute \u00b7 Scaling Curve",
      "engine": "HTML / SVG / JS",
      "attacks": [
        {
          "key": "compressai_q3_crf28",
          "label": "CompressAI Neural Q3",
          "desc": "Learned hyperprior neural compression",
          "video": "assets/videos/editorial_compute_compressai_q3_crf28.mp4",
          "psnr": 32.69,
          "payload_hex": "724489f5",
          "scores": [
            {
              "key": "unified",
              "name": "RenderMark",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "724489f5",
              "known_payload": false
            },
            {
              "key": "legacy",
              "name": "RM-Global",
              "matched_bits": 17,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "10a805eb",
              "known_payload": false
            },
            {
              "key": "trustmark_q",
              "name": "TrustMark-Q",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "724489f5",
              "known_payload": false
            },
            {
              "key": "pixelseal",
              "name": "PixelSeal",
              "matched_bits": 30,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "72449bf5",
              "known_payload": false
            },
            {
              "key": "videoseal",
              "name": "VideoSeal",
              "matched_bits": 23,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "225086f1",
              "known_payload": false
            },
            {
              "key": "dwtdctsvd",
              "name": "DWT-DCT-SVD",
              "matched_bits": 21,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "33f7c5fd",
              "known_payload": true
            },
            {
              "key": "rivagan",
              "name": "RivaGAN",
              "matched_bits": 20,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "5061c3db",
              "known_payload": true
            }
          ]
        },
        {
          "key": "rot180_crf28",
          "label": "180\u00b0 Rotation",
          "desc": "Full orientation inversion (no TTA)",
          "video": "assets/videos/editorial_compute_rot180_crf28.mp4",
          "psnr": 37.58,
          "payload_hex": "724489f5",
          "scores": [
            {
              "key": "unified",
              "name": "RenderMark",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "724489f5",
              "known_payload": false
            },
            {
              "key": "legacy",
              "name": "RM-Global",
              "matched_bits": 16,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "50aa7b5d",
              "known_payload": false
            },
            {
              "key": "trustmark_q",
              "name": "TrustMark-Q",
              "matched_bits": 15,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "1e3b0fbf",
              "known_payload": false
            },
            {
              "key": "pixelseal",
              "name": "PixelSeal",
              "matched_bits": 21,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "b1698174",
              "known_payload": false
            },
            {
              "key": "videoseal",
              "name": "VideoSeal",
              "matched_bits": 19,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "d1969f35",
              "known_payload": false
            },
            {
              "key": "dwtdctsvd",
              "name": "DWT-DCT-SVD",
              "matched_bits": 15,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "ddc7c100",
              "known_payload": true
            },
            {
              "key": "rivagan",
              "name": "RivaGAN",
              "matched_bits": 22,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "4061c3f7",
              "known_payload": true
            }
          ]
        },
        {
          "key": "hqdn3d_spatial_crf28",
          "label": "Spatial HQDN3D",
          "desc": "Strong spatial low-pass denoising",
          "video": "assets/videos/editorial_compute_hqdn3d_spatial_crf28.mp4",
          "psnr": 36.71,
          "payload_hex": "724489f5",
          "scores": [
            {
              "key": "unified",
              "name": "RenderMark",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "724489f5",
              "known_payload": false
            },
            {
              "key": "legacy",
              "name": "RM-Global",
              "matched_bits": 16,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "50aa7b5d",
              "known_payload": false
            },
            {
              "key": "trustmark_q",
              "name": "TrustMark-Q",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "724489f5",
              "known_payload": false
            },
            {
              "key": "pixelseal",
              "name": "PixelSeal",
              "matched_bits": 27,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "f2c08df1",
              "known_payload": false
            },
            {
              "key": "videoseal",
              "name": "VideoSeal",
              "matched_bits": 26,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "1b44a9f7",
              "known_payload": false
            },
            {
              "key": "dwtdctsvd",
              "name": "DWT-DCT-SVD",
              "matched_bits": 21,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "22f7c5fd",
              "known_payload": true
            },
            {
              "key": "rivagan",
              "name": "RivaGAN",
              "matched_bits": 23,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "7065c3df",
              "known_payload": true
            }
          ]
        },
        {
          "key": "pip_overlay_crf28",
          "label": "PiP Overlay",
          "desc": "70% picture-in-picture inset + 2 overlays",
          "video": "assets/videos/editorial_compute_pip_overlay_crf28.mp4",
          "psnr": 4.7,
          "payload_hex": "724489f5",
          "scores": [
            {
              "key": "unified",
              "name": "RenderMark",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "724489f5",
              "known_payload": false
            },
            {
              "key": "legacy",
              "name": "RM-Global",
              "matched_bits": 16,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "50aa7b5d",
              "known_payload": false
            },
            {
              "key": "trustmark_q",
              "name": "TrustMark-Q",
              "matched_bits": 18,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "c45e2c55",
              "known_payload": false
            },
            {
              "key": "pixelseal",
              "name": "PixelSeal",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "724489f5",
              "known_payload": false
            },
            {
              "key": "videoseal",
              "name": "VideoSeal",
              "matched_bits": 20,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "c8c7b9b1",
              "known_payload": false
            },
            {
              "key": "dwtdctsvd",
              "name": "DWT-DCT-SVD",
              "matched_bits": 14,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "2df7c5fa",
              "known_payload": true
            },
            {
              "key": "rivagan",
              "name": "RivaGAN",
              "matched_bits": 21,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "6465c5d6",
              "known_payload": true
            }
          ]
        },
        {
          "key": "hevc_crf30",
          "label": "HEVC CRF 30",
          "desc": "Aggressive H.265 / HEVC CRF 30 compression",
          "video": "assets/videos/editorial_compute_hevc_crf30.mp4",
          "psnr": 38.04,
          "payload_hex": "724489f5",
          "scores": [
            {
              "key": "unified",
              "name": "RenderMark",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "724489f5",
              "known_payload": false
            },
            {
              "key": "legacy",
              "name": "RM-Global",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "724489f5",
              "known_payload": false
            },
            {
              "key": "trustmark_q",
              "name": "TrustMark-Q",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "724489f5",
              "known_payload": false
            },
            {
              "key": "pixelseal",
              "name": "PixelSeal",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "724489f5",
              "known_payload": false
            },
            {
              "key": "videoseal",
              "name": "VideoSeal",
              "matched_bits": 23,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "5d5089a5",
              "known_payload": false
            },
            {
              "key": "dwtdctsvd",
              "name": "DWT-DCT-SVD",
              "matched_bits": 17,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "2ff7c5ff",
              "known_payload": true
            },
            {
              "key": "rivagan",
              "name": "RivaGAN",
              "matched_bits": 26,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "7065c3f5",
              "known_payload": true
            }
          ]
        },
        {
          "key": "crf28",
          "label": "H.264 CRF 28",
          "desc": "Heavy H.264 CRF 28 platform transcode",
          "video": "assets/videos/editorial_compute_crf28.mp4",
          "psnr": 37.65,
          "payload_hex": "724489f5",
          "scores": [
            {
              "key": "unified",
              "name": "RenderMark",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "724489f5",
              "known_payload": false
            },
            {
              "key": "legacy",
              "name": "RM-Global",
              "matched_bits": 16,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "50aa7b5d",
              "known_payload": false
            },
            {
              "key": "trustmark_q",
              "name": "TrustMark-Q",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "724489f5",
              "known_payload": false
            },
            {
              "key": "pixelseal",
              "name": "PixelSeal",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "724489f5",
              "known_payload": false
            },
            {
              "key": "videoseal",
              "name": "VideoSeal",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "724489f5",
              "known_payload": false
            },
            {
              "key": "dwtdctsvd",
              "name": "DWT-DCT-SVD",
              "matched_bits": 27,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "72e7c9f5",
              "known_payload": true
            },
            {
              "key": "rivagan",
              "name": "RivaGAN",
              "matched_bits": 29,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "704483f5",
              "known_payload": true
            }
          ]
        }
      ]
    },
    "skyrun_3d": {
      "id": "skyrun_3d",
      "scene": "frontier/demo2_xiaoke_skyrun",
      "title": "3D Gameplay \u00b7 Xiaoke Sky Run",
      "engine": "Blender 3D / EEVEE",
      "attacks": [
        {
          "key": "compressai_q3_crf28",
          "label": "CompressAI Neural Q3",
          "desc": "Learned hyperprior neural compression",
          "video": "assets/videos/skyrun_3d_compressai_q3_crf28.mp4",
          "psnr": 33.87,
          "payload_hex": "fc68031b",
          "scores": [
            {
              "key": "unified",
              "name": "RenderMark",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "legacy",
              "name": "RM-Global",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "trustmark_q",
              "name": "TrustMark-Q",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "pixelseal",
              "name": "PixelSeal",
              "matched_bits": 30,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "fc69131b",
              "known_payload": false
            },
            {
              "key": "videoseal",
              "name": "VideoSeal",
              "matched_bits": 30,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "fc68071a",
              "known_payload": false
            },
            {
              "key": "dwtdctsvd",
              "name": "DWT-DCT-SVD",
              "matched_bits": 23,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "34e007fb",
              "known_payload": true
            },
            {
              "key": "rivagan",
              "name": "RivaGAN",
              "matched_bits": 21,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "e841c1fb",
              "known_payload": true
            }
          ]
        },
        {
          "key": "rot180_crf28",
          "label": "180\u00b0 Rotation",
          "desc": "Full orientation inversion (no TTA)",
          "video": "assets/videos/skyrun_3d_rot180_crf28.mp4",
          "psnr": 35.79,
          "payload_hex": "fc68031b",
          "scores": [
            {
              "key": "unified",
              "name": "RenderMark",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "legacy",
              "name": "RM-Global",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "trustmark_q",
              "name": "TrustMark-Q",
              "matched_bits": 17,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "b2d9a2a3",
              "known_payload": false
            },
            {
              "key": "pixelseal",
              "name": "PixelSeal",
              "matched_bits": 23,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "b9680941",
              "known_payload": false
            },
            {
              "key": "videoseal",
              "name": "VideoSeal",
              "matched_bits": 21,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "d9484c09",
              "known_payload": false
            },
            {
              "key": "dwtdctsvd",
              "name": "DWT-DCT-SVD",
              "matched_bits": 18,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "4dc01696",
              "known_payload": true
            },
            {
              "key": "rivagan",
              "name": "RivaGAN",
              "matched_bits": 17,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "6401e1eb",
              "known_payload": true
            }
          ]
        },
        {
          "key": "hqdn3d_spatial_crf28",
          "label": "Spatial HQDN3D",
          "desc": "Strong spatial low-pass denoising",
          "video": "assets/videos/skyrun_3d_hqdn3d_spatial_crf28.mp4",
          "psnr": 34.73,
          "payload_hex": "fc68031b",
          "scores": [
            {
              "key": "unified",
              "name": "RenderMark",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "legacy",
              "name": "RM-Global",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "trustmark_q",
              "name": "TrustMark-Q",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "pixelseal",
              "name": "PixelSeal",
              "matched_bits": 27,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "3c62071b",
              "known_payload": false
            },
            {
              "key": "videoseal",
              "name": "VideoSeal",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "dwtdctsvd",
              "name": "DWT-DCT-SVD",
              "matched_bits": 25,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "58e0079b",
              "known_payload": true
            },
            {
              "key": "rivagan",
              "name": "RivaGAN",
              "matched_bits": 26,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "ec4903fb",
              "known_payload": true
            }
          ]
        },
        {
          "key": "pip_overlay_crf28",
          "label": "PiP Overlay",
          "desc": "70% picture-in-picture inset + 2 overlays",
          "video": "assets/videos/skyrun_3d_pip_overlay_crf28.mp4",
          "psnr": 8.39,
          "payload_hex": "fc68031b",
          "scores": [
            {
              "key": "unified",
              "name": "RenderMark",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "legacy",
              "name": "RM-Global",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "trustmark_q",
              "name": "TrustMark-Q",
              "matched_bits": 12,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "8857f8fb",
              "known_payload": false
            },
            {
              "key": "pixelseal",
              "name": "PixelSeal",
              "matched_bits": 29,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "bc6a039b",
              "known_payload": false
            },
            {
              "key": "videoseal",
              "name": "VideoSeal",
              "matched_bits": 27,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "fce9110b",
              "known_payload": false
            },
            {
              "key": "dwtdctsvd",
              "name": "DWT-DCT-SVD",
              "matched_bits": 15,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "4ae7e7fb",
              "known_payload": true
            },
            {
              "key": "rivagan",
              "name": "RivaGAN",
              "matched_bits": 24,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "ec44c37b",
              "known_payload": true
            }
          ]
        },
        {
          "key": "hevc_crf30",
          "label": "HEVC CRF 30",
          "desc": "Aggressive H.265 / HEVC compression",
          "video": "assets/videos/skyrun_3d_hevc_crf30.mp4",
          "psnr": 35.54,
          "payload_hex": "fc68031b",
          "scores": [
            {
              "key": "unified",
              "name": "RenderMark",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "legacy",
              "name": "RM-Global",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "trustmark_q",
              "name": "TrustMark-Q",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "pixelseal",
              "name": "PixelSeal",
              "matched_bits": 23,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "7a782d5b",
              "known_payload": false
            },
            {
              "key": "videoseal",
              "name": "VideoSeal",
              "matched_bits": 26,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "f4a8211a",
              "known_payload": false
            },
            {
              "key": "dwtdctsvd",
              "name": "DWT-DCT-SVD",
              "matched_bits": 21,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "4ae007fb",
              "known_payload": true
            },
            {
              "key": "rivagan",
              "name": "RivaGAN",
              "matched_bits": 28,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "fc4903db",
              "known_payload": true
            }
          ]
        },
        {
          "key": "crf28",
          "label": "H.264 CRF 28",
          "desc": "Heavy H.264 platform transcode",
          "video": "assets/videos/skyrun_3d_crf28.mp4",
          "psnr": 35.78,
          "payload_hex": "fc68031b",
          "scores": [
            {
              "key": "unified",
              "name": "RenderMark",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "legacy",
              "name": "RM-Global",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "trustmark_q",
              "name": "TrustMark-Q",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "pixelseal",
              "name": "PixelSeal",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "videoseal",
              "name": "VideoSeal",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": false
            },
            {
              "key": "dwtdctsvd",
              "name": "DWT-DCT-SVD",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "fc68031b",
              "known_payload": true
            },
            {
              "key": "rivagan",
              "name": "RivaGAN",
              "matched_bits": 31,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "fc68035b",
              "known_payload": true
            }
          ]
        }
      ]
    },
    "gradient_flow": {
      "id": "gradient_flow",
      "scene": "frontier/gemini_05_manim_gradient_flow",
      "title": "Manim Calculus \u00b7 Gradient Flow",
      "engine": "Manim / Cairo",
      "attacks": [
        {
          "key": "compressai_q3_crf28",
          "label": "CompressAI Neural Q3",
          "desc": "Learned hyperprior neural compression",
          "video": "assets/videos/gradient_flow_compressai_q3_crf28.mp4",
          "psnr": 32.05,
          "payload_hex": "767aae34",
          "scores": [
            {
              "key": "unified",
              "name": "RenderMark",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "legacy",
              "name": "RM-Global",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "trustmark_q",
              "name": "TrustMark-Q",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "pixelseal",
              "name": "PixelSeal",
              "matched_bits": 31,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "766aae34",
              "known_payload": false
            },
            {
              "key": "videoseal",
              "name": "VideoSeal",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "dwtdctsvd",
              "name": "DWT-DCT-SVD",
              "matched_bits": 23,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "734e8e21",
              "known_payload": true
            },
            {
              "key": "rivagan",
              "name": "RivaGAN",
              "matched_bits": 21,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "96f82531",
              "known_payload": true
            }
          ]
        },
        {
          "key": "rot180_crf28",
          "label": "180\u00b0 Rotation",
          "desc": "Full orientation inversion (no TTA)",
          "video": "assets/videos/gradient_flow_rot180_crf28.mp4",
          "psnr": 35.39,
          "payload_hex": "767aae34",
          "scores": [
            {
              "key": "unified",
              "name": "RenderMark",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "legacy",
              "name": "RM-Global",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "trustmark_q",
              "name": "TrustMark-Q",
              "matched_bits": 12,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "2bc018de",
              "known_payload": false
            },
            {
              "key": "pixelseal",
              "name": "PixelSeal",
              "matched_bits": 12,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "792fc0db",
              "known_payload": false
            },
            {
              "key": "videoseal",
              "name": "VideoSeal",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "dwtdctsvd",
              "name": "DWT-DCT-SVD",
              "matched_bits": 16,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "dbb2bd81",
              "known_payload": true
            },
            {
              "key": "rivagan",
              "name": "RivaGAN",
              "matched_bits": 20,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "b7ff6d31",
              "known_payload": true
            }
          ]
        },
        {
          "key": "hqdn3d_spatial_crf28",
          "label": "Spatial HQDN3D",
          "desc": "Strong spatial low-pass denoising",
          "video": "assets/videos/gradient_flow_hqdn3d_spatial_crf28.mp4",
          "psnr": 35.15,
          "payload_hex": "767aae34",
          "scores": [
            {
              "key": "unified",
              "name": "RenderMark",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "legacy",
              "name": "RM-Global",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "trustmark_q",
              "name": "TrustMark-Q",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "pixelseal",
              "name": "PixelSeal",
              "matched_bits": 30,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "765a2e34",
              "known_payload": false
            },
            {
              "key": "videoseal",
              "name": "VideoSeal",
              "matched_bits": 29,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "767ae734",
              "known_payload": false
            },
            {
              "key": "dwtdctsvd",
              "name": "DWT-DCT-SVD",
              "matched_bits": 26,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "737eae21",
              "known_payload": true
            },
            {
              "key": "rivagan",
              "name": "RivaGAN",
              "matched_bits": 25,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "b7f8af35",
              "known_payload": true
            }
          ]
        },
        {
          "key": "pip_overlay_crf28",
          "label": "PiP Overlay",
          "desc": "70% picture-in-picture inset + 2 overlays",
          "video": "assets/videos/gradient_flow_pip_overlay_crf28.mp4",
          "psnr": 14.58,
          "payload_hex": "767aae34",
          "scores": [
            {
              "key": "unified",
              "name": "RenderMark",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "legacy",
              "name": "RM-Global",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "trustmark_q",
              "name": "TrustMark-Q",
              "matched_bits": 14,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "f02703f3",
              "known_payload": false
            },
            {
              "key": "pixelseal",
              "name": "PixelSeal",
              "matched_bits": 31,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "766aae34",
              "known_payload": false
            },
            {
              "key": "videoseal",
              "name": "VideoSeal",
              "matched_bits": 21,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "4afa003c",
              "known_payload": false
            },
            {
              "key": "dwtdctsvd",
              "name": "DWT-DCT-SVD",
              "matched_bits": 18,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "734e9121",
              "known_payload": true
            },
            {
              "key": "rivagan",
              "name": "RivaGAN",
              "matched_bits": 24,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "777ae5a5",
              "known_payload": true
            }
          ]
        },
        {
          "key": "hevc_crf30",
          "label": "HEVC CRF 30",
          "desc": "Aggressive H.265 / HEVC CRF 30 compression",
          "video": "assets/videos/gradient_flow_hevc_crf30.mp4",
          "psnr": 35.47,
          "payload_hex": "767aae34",
          "scores": [
            {
              "key": "unified",
              "name": "RenderMark",
              "matched_bits": 19,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "fc2e23a5",
              "known_payload": false
            },
            {
              "key": "legacy",
              "name": "RM-Global",
              "matched_bits": 9,
              "total_bits": 32,
              "verified": false,
              "detected": false,
              "decoded_hex": "a0c100db",
              "known_payload": false
            },
            {
              "key": "trustmark_q",
              "name": "TrustMark-Q",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "pixelseal",
              "name": "PixelSeal",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "videoseal",
              "name": "VideoSeal",
              "matched_bits": 31,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "767aae35",
              "known_payload": false
            },
            {
              "key": "dwtdctsvd",
              "name": "DWT-DCT-SVD",
              "matched_bits": 24,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "735e8e21",
              "known_payload": true
            },
            {
              "key": "rivagan",
              "name": "RivaGAN",
              "matched_bits": 28,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "777aafbc",
              "known_payload": true
            }
          ]
        },
        {
          "key": "crf28",
          "label": "H.264 CRF 28",
          "desc": "Heavy H.264 CRF 28 platform transcode",
          "video": "assets/videos/gradient_flow_crf28.mp4",
          "psnr": 35.4,
          "payload_hex": "767aae34",
          "scores": [
            {
              "key": "unified",
              "name": "RenderMark",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "legacy",
              "name": "RM-Global",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "trustmark_q",
              "name": "TrustMark-Q",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "pixelseal",
              "name": "PixelSeal",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "videoseal",
              "name": "VideoSeal",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": false
            },
            {
              "key": "dwtdctsvd",
              "name": "DWT-DCT-SVD",
              "matched_bits": 32,
              "total_bits": 32,
              "verified": true,
              "detected": true,
              "decoded_hex": "767aae34",
              "known_payload": true
            },
            {
              "key": "rivagan",
              "name": "RivaGAN",
              "matched_bits": 30,
              "total_bits": 32,
              "verified": false,
              "detected": true,
              "decoded_hex": "777aaf34",
              "known_payload": true
            }
          ]
        }
      ]
    }
  },
  "stress30": {
    "all": {
      "label": "All 30 Scenes",
      "n": 30,
      "rows": [
        {
          "key": "realesrgan_wash_crf28",
          "label": "Real-ESRGAN wash",
          "cells": {
            "unified": {
              "verified": 29,
              "detected": 30,
              "n": 30,
              "bit_acc": 98.2,
              "psnr": 29.9
            },
            "legacy": {
              "verified": 29,
              "detected": 30,
              "n": 30,
              "bit_acc": 98.2,
              "psnr": 30.0
            },
            "trustmark_q": {
              "verified": 2,
              "detected": 9,
              "n": 30,
              "bit_acc": 73.0,
              "psnr": 30.0
            },
            "pixelseal": {
              "verified": 1,
              "detected": 8,
              "n": 30,
              "bit_acc": 68.8,
              "psnr": 30.0
            },
            "videoseal": {
              "verified": 0,
              "detected": 1,
              "n": 30,
              "bit_acc": 62.2,
              "psnr": 30.0
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 3,
              "n": 30,
              "bit_acc": 55.9,
              "psnr": 29.7
            },
            "rivagan": {
              "verified": 0,
              "detected": 0,
              "n": 30,
              "bit_acc": 51.7,
              "psnr": 29.9
            }
          }
        },
        {
          "key": "compressai_q3_crf28",
          "label": "CompressAI Q3",
          "cells": {
            "unified": {
              "verified": 28,
              "detected": 30,
              "n": 30,
              "bit_acc": 97.3,
              "psnr": 34.6
            },
            "legacy": {
              "verified": 28,
              "detected": 30,
              "n": 30,
              "bit_acc": 97.3,
              "psnr": 34.4
            },
            "trustmark_q": {
              "verified": 21,
              "detected": 29,
              "n": 30,
              "bit_acc": 97.5,
              "psnr": 34.7
            },
            "pixelseal": {
              "verified": 14,
              "detected": 30,
              "n": 30,
              "bit_acc": 96.9,
              "psnr": 34.7
            },
            "videoseal": {
              "verified": 8,
              "detected": 18,
              "n": 30,
              "bit_acc": 81.1,
              "psnr": 34.7
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 12,
              "n": 30,
              "bit_acc": 64.0,
              "psnr": 34.6
            },
            "rivagan": {
              "verified": 0,
              "detected": 3,
              "n": 30,
              "bit_acc": 52.3,
              "psnr": 34.4
            }
          }
        },
        {
          "key": "vae_regen_n01_crf28",
          "label": "SD-VAE (\u03c3=0.1)",
          "cells": {
            "unified": {
              "verified": 25,
              "detected": 29,
              "n": 30,
              "bit_acc": 93.6,
              "psnr": 33.8
            },
            "legacy": {
              "verified": 29,
              "detected": 30,
              "n": 30,
              "bit_acc": 98.4,
              "psnr": 33.8
            },
            "trustmark_q": {
              "verified": 30,
              "detected": 30,
              "n": 30,
              "bit_acc": 100.0,
              "psnr": 33.9
            },
            "pixelseal": {
              "verified": 25,
              "detected": 30,
              "n": 30,
              "bit_acc": 98.5,
              "psnr": 34.0
            },
            "videoseal": {
              "verified": 11,
              "detected": 18,
              "n": 30,
              "bit_acc": 87.2,
              "psnr": 34.0
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 23,
              "n": 30,
              "bit_acc": 70.9,
              "psnr": 33.7
            },
            "rivagan": {
              "verified": 0,
              "detected": 7,
              "n": 30,
              "bit_acc": 57.9,
              "psnr": 33.6
            }
          }
        },
        {
          "key": "vae_regen_crf28",
          "label": "SD-VAE (\u03c3=0)",
          "cells": {
            "unified": {
              "verified": 26,
              "detected": 29,
              "n": 30,
              "bit_acc": 95.9,
              "psnr": 33.9
            },
            "legacy": {
              "verified": 28,
              "detected": 30,
              "n": 30,
              "bit_acc": 96.9,
              "psnr": 33.9
            },
            "trustmark_q": {
              "verified": 30,
              "detected": 30,
              "n": 30,
              "bit_acc": 100.0,
              "psnr": 34.1
            },
            "pixelseal": {
              "verified": 28,
              "detected": 30,
              "n": 30,
              "bit_acc": 99.1,
              "psnr": 34.2
            },
            "videoseal": {
              "verified": 14,
              "detected": 28,
              "n": 30,
              "bit_acc": 93.0,
              "psnr": 34.1
            },
            "dwtdctsvd": {
              "verified": 1,
              "detected": 23,
              "n": 30,
              "bit_acc": 72.1,
              "psnr": 33.9
            },
            "rivagan": {
              "verified": 0,
              "detected": 7,
              "n": 30,
              "bit_acc": 59.6,
              "psnr": 33.7
            }
          }
        },
        {
          "key": "rot180_crf28",
          "label": "Rotation 180\u00b0",
          "cells": {
            "unified": {
              "verified": 28,
              "detected": 29,
              "n": 30,
              "bit_acc": 96.9,
              "psnr": 13.6
            },
            "legacy": {
              "verified": 27,
              "detected": 30,
              "n": 30,
              "bit_acc": 96.5,
              "psnr": 13.6
            },
            "trustmark_q": {
              "verified": 0,
              "detected": 1,
              "n": 30,
              "bit_acc": 52.9,
              "psnr": 13.6
            },
            "pixelseal": {
              "verified": 0,
              "detected": 1,
              "n": 30,
              "bit_acc": 55.1,
              "psnr": 13.6
            },
            "videoseal": {
              "verified": 7,
              "detected": 13,
              "n": 30,
              "bit_acc": 72.5,
              "psnr": 13.5
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 2,
              "n": 30,
              "bit_acc": 52.9,
              "psnr": 13.5
            },
            "rivagan": {
              "verified": 0,
              "detected": 3,
              "n": 30,
              "bit_acc": 51.2,
              "psnr": 13.6
            }
          }
        },
        {
          "key": "hqdn3d_spatial_crf28",
          "label": "HQDN3D (spatial)",
          "cells": {
            "unified": {
              "verified": 29,
              "detected": 30,
              "n": 30,
              "bit_acc": 98.4,
              "psnr": 37.5
            },
            "legacy": {
              "verified": 28,
              "detected": 30,
              "n": 30,
              "bit_acc": 96.9,
              "psnr": 37.3
            },
            "trustmark_q": {
              "verified": 23,
              "detected": 29,
              "n": 30,
              "bit_acc": 98.8,
              "psnr": 37.7
            },
            "pixelseal": {
              "verified": 6,
              "detected": 20,
              "n": 30,
              "bit_acc": 87.3,
              "psnr": 37.7
            },
            "videoseal": {
              "verified": 6,
              "detected": 14,
              "n": 30,
              "bit_acc": 82.5,
              "psnr": 37.7
            },
            "dwtdctsvd": {
              "verified": 1,
              "detected": 28,
              "n": 30,
              "bit_acc": 75.5,
              "psnr": 37.4
            },
            "rivagan": {
              "verified": 0,
              "detected": 12,
              "n": 30,
              "bit_acc": 65.8,
              "psnr": 37.3
            }
          }
        },
        {
          "key": "pip_overlay_crf28",
          "label": "PiP overlay",
          "cells": {
            "unified": {
              "verified": 28,
              "detected": 29,
              "n": 30,
              "bit_acc": 96.6,
              "psnr": 9.6
            },
            "legacy": {
              "verified": 20,
              "detected": 28,
              "n": 30,
              "bit_acc": 84.6,
              "psnr": 9.6
            },
            "trustmark_q": {
              "verified": 0,
              "detected": 0,
              "n": 30,
              "bit_acc": 51.9,
              "psnr": 9.7
            },
            "pixelseal": {
              "verified": 24,
              "detected": 30,
              "n": 30,
              "bit_acc": 99.0,
              "psnr": 9.6
            },
            "videoseal": {
              "verified": 0,
              "detected": 0,
              "n": 30,
              "bit_acc": 53.9,
              "psnr": 9.6
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 0,
              "n": 30,
              "bit_acc": 53.0,
              "psnr": 9.7
            },
            "rivagan": {
              "verified": 0,
              "detected": 11,
              "n": 30,
              "bit_acc": 65.5,
              "psnr": 9.6
            }
          }
        },
        {
          "key": "unmarker_wash_crf28",
          "label": "Spectral-LPIPS*",
          "cells": {
            "unified": {
              "verified": 29,
              "detected": 30,
              "n": 30,
              "bit_acc": 98.4,
              "psnr": 34.9
            },
            "legacy": {
              "verified": 29,
              "detected": 30,
              "n": 30,
              "bit_acc": 98.4,
              "psnr": 34.6
            },
            "trustmark_q": {
              "verified": 30,
              "detected": 30,
              "n": 30,
              "bit_acc": 100.0,
              "psnr": 35.1
            },
            "pixelseal": {
              "verified": 30,
              "detected": 30,
              "n": 30,
              "bit_acc": 100.0,
              "psnr": 35.1
            },
            "videoseal": {
              "verified": 17,
              "detected": 29,
              "n": 30,
              "bit_acc": 96.2,
              "psnr": 35.1
            },
            "dwtdctsvd": {
              "verified": 16,
              "detected": 28,
              "n": 30,
              "bit_acc": 93.4,
              "psnr": 35.0
            },
            "rivagan": {
              "verified": 2,
              "detected": 25,
              "n": 30,
              "bit_acc": 78.6,
              "psnr": 34.9
            }
          }
        },
        {
          "key": "bm3d_crf28",
          "label": "BM3D",
          "cells": {
            "unified": {
              "verified": 28,
              "detected": 28,
              "n": 30,
              "bit_acc": 98.8,
              "psnr": 38.1
            },
            "legacy": {
              "verified": 28,
              "detected": 29,
              "n": 30,
              "bit_acc": 98.3,
              "psnr": 37.9
            },
            "trustmark_q": {
              "verified": 30,
              "detected": 30,
              "n": 30,
              "bit_acc": 100.0,
              "psnr": 38.4
            },
            "pixelseal": {
              "verified": 29,
              "detected": 30,
              "n": 30,
              "bit_acc": 99.7,
              "psnr": 38.4
            },
            "videoseal": {
              "verified": 19,
              "detected": 29,
              "n": 30,
              "bit_acc": 96.5,
              "psnr": 38.5
            },
            "dwtdctsvd": {
              "verified": 4,
              "detected": 28,
              "n": 30,
              "bit_acc": 87.5,
              "psnr": 38.1
            },
            "rivagan": {
              "verified": 1,
              "detected": 28,
              "n": 30,
              "bit_acc": 81.0,
              "psnr": 37.9
            }
          }
        },
        {
          "key": "crf28",
          "label": "H.264 CRF28",
          "cells": {
            "unified": {
              "verified": 28,
              "detected": 29,
              "n": 30,
              "bit_acc": 98.4,
              "psnr": 38.2
            },
            "legacy": {
              "verified": 28,
              "detected": 30,
              "n": 30,
              "bit_acc": 98.1,
              "psnr": 37.9
            },
            "trustmark_q": {
              "verified": 30,
              "detected": 30,
              "n": 30,
              "bit_acc": 100.0,
              "psnr": 38.4
            },
            "pixelseal": {
              "verified": 29,
              "detected": 30,
              "n": 30,
              "bit_acc": 99.8,
              "psnr": 38.4
            },
            "videoseal": {
              "verified": 20,
              "detected": 29,
              "n": 30,
              "bit_acc": 97.2,
              "psnr": 38.5
            },
            "dwtdctsvd": {
              "verified": 28,
              "detected": 28,
              "n": 30,
              "bit_acc": 96.6,
              "psnr": 38.2
            },
            "rivagan": {
              "verified": 1,
              "detected": 28,
              "n": 30,
              "bit_acc": 82.0,
              "psnr": 38.0
            }
          }
        },
        {
          "key": "hevc_crf30",
          "label": "HEVC CRF30",
          "cells": {
            "unified": {
              "verified": 13,
              "detected": 25,
              "n": 30,
              "bit_acc": 73.5,
              "psnr": 38.5
            },
            "legacy": {
              "verified": 21,
              "detected": 30,
              "n": 30,
              "bit_acc": 85.9,
              "psnr": 38.3
            },
            "trustmark_q": {
              "verified": 30,
              "detected": 30,
              "n": 30,
              "bit_acc": 100.0,
              "psnr": 38.7
            },
            "pixelseal": {
              "verified": 21,
              "detected": 28,
              "n": 30,
              "bit_acc": 95.1,
              "psnr": 38.8
            },
            "videoseal": {
              "verified": 8,
              "detected": 24,
              "n": 30,
              "bit_acc": 89.4,
              "psnr": 38.8
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 20,
              "n": 30,
              "bit_acc": 69.5,
              "psnr": 38.1
            },
            "rivagan": {
              "verified": 0,
              "detected": 16,
              "n": 30,
              "bit_acc": 69.9,
              "psnr": 38.1
            }
          }
        }
      ],
      "totals": {
        "unified": {
          "verified": 291,
          "detected": 318,
          "total": 330
        },
        "legacy": {
          "verified": 295,
          "detected": 327,
          "total": 330
        },
        "trustmark_q": {
          "verified": 226,
          "detected": 248,
          "total": 330
        },
        "pixelseal": {
          "verified": 207,
          "detected": 267,
          "total": 330
        },
        "videoseal": {
          "verified": 110,
          "detected": 203,
          "total": 330
        },
        "dwtdctsvd": {
          "verified": 50,
          "detected": 195,
          "total": 330
        },
        "rivagan": {
          "verified": 4,
          "detected": 140,
          "total": 330
        }
      }
    },
    "glm": {
      "label": "HTML \u00b7 GLM (8)",
      "n": 8,
      "rows": [
        {
          "key": "realesrgan_wash_crf28",
          "label": "Real-ESRGAN wash",
          "cells": {
            "unified": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 29.4
            },
            "legacy": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 29.5
            },
            "trustmark_q": {
              "verified": 1,
              "detected": 4,
              "n": 8,
              "bit_acc": 78.1,
              "psnr": 29.5
            },
            "pixelseal": {
              "verified": 0,
              "detected": 1,
              "n": 8,
              "bit_acc": 68.4,
              "psnr": 29.4
            },
            "videoseal": {
              "verified": 0,
              "detected": 0,
              "n": 8,
              "bit_acc": 62.1,
              "psnr": 29.4
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 2,
              "n": 8,
              "bit_acc": 58.2,
              "psnr": 29.1
            },
            "rivagan": {
              "verified": 0,
              "detected": 0,
              "n": 8,
              "bit_acc": 53.1,
              "psnr": 29.4
            }
          }
        },
        {
          "key": "compressai_q3_crf28",
          "label": "CompressAI Q3",
          "cells": {
            "unified": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 33.9
            },
            "legacy": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 33.9
            },
            "trustmark_q": {
              "verified": 6,
              "detected": 8,
              "n": 8,
              "bit_acc": 98.4,
              "psnr": 34.2
            },
            "pixelseal": {
              "verified": 4,
              "detected": 8,
              "n": 8,
              "bit_acc": 96.9,
              "psnr": 34.1
            },
            "videoseal": {
              "verified": 3,
              "detected": 4,
              "n": 8,
              "bit_acc": 81.2,
              "psnr": 34.1
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 2,
              "n": 8,
              "bit_acc": 61.7,
              "psnr": 34.0
            },
            "rivagan": {
              "verified": 0,
              "detected": 1,
              "n": 8,
              "bit_acc": 52.7,
              "psnr": 34.0
            }
          }
        },
        {
          "key": "vae_regen_n01_crf28",
          "label": "SD-VAE (\u03c3=0.1)",
          "cells": {
            "unified": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 33.9
            },
            "legacy": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 33.9
            },
            "trustmark_q": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 34.0
            },
            "pixelseal": {
              "verified": 6,
              "detected": 8,
              "n": 8,
              "bit_acc": 98.8,
              "psnr": 34.1
            },
            "videoseal": {
              "verified": 1,
              "detected": 3,
              "n": 8,
              "bit_acc": 80.1,
              "psnr": 34.1
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 6,
              "n": 8,
              "bit_acc": 69.9,
              "psnr": 33.7
            },
            "rivagan": {
              "verified": 0,
              "detected": 2,
              "n": 8,
              "bit_acc": 61.3,
              "psnr": 33.7
            }
          }
        },
        {
          "key": "vae_regen_crf28",
          "label": "SD-VAE (\u03c3=0)",
          "cells": {
            "unified": {
              "verified": 7,
              "detected": 8,
              "n": 8,
              "bit_acc": 98.0,
              "psnr": 34.0
            },
            "legacy": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 34.0
            },
            "trustmark_q": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 34.2
            },
            "pixelseal": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 34.3
            },
            "videoseal": {
              "verified": 2,
              "detected": 6,
              "n": 8,
              "bit_acc": 85.9,
              "psnr": 34.3
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 6,
              "n": 8,
              "bit_acc": 71.1,
              "psnr": 34.0
            },
            "rivagan": {
              "verified": 0,
              "detected": 2,
              "n": 8,
              "bit_acc": 62.9,
              "psnr": 33.9
            }
          }
        },
        {
          "key": "rot180_crf28",
          "label": "Rotation 180\u00b0",
          "cells": {
            "unified": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 12.0
            },
            "legacy": {
              "verified": 7,
              "detected": 8,
              "n": 8,
              "bit_acc": 94.1,
              "psnr": 12.0
            },
            "trustmark_q": {
              "verified": 0,
              "detected": 0,
              "n": 8,
              "bit_acc": 57.4,
              "psnr": 12.0
            },
            "pixelseal": {
              "verified": 0,
              "detected": 0,
              "n": 8,
              "bit_acc": 56.6,
              "psnr": 12.0
            },
            "videoseal": {
              "verified": 1,
              "detected": 1,
              "n": 8,
              "bit_acc": 58.6,
              "psnr": 12.0
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 0,
              "n": 8,
              "bit_acc": 56.2,
              "psnr": 12.0
            },
            "rivagan": {
              "verified": 0,
              "detected": 0,
              "n": 8,
              "bit_acc": 50.4,
              "psnr": 12.0
            }
          }
        },
        {
          "key": "hqdn3d_spatial_crf28",
          "label": "HQDN3D (spatial)",
          "cells": {
            "unified": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 36.4
            },
            "legacy": {
              "verified": 7,
              "detected": 8,
              "n": 8,
              "bit_acc": 94.1,
              "psnr": 36.4
            },
            "trustmark_q": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 36.8
            },
            "pixelseal": {
              "verified": 3,
              "detected": 5,
              "n": 8,
              "bit_acc": 89.5,
              "psnr": 36.8
            },
            "videoseal": {
              "verified": 1,
              "detected": 3,
              "n": 8,
              "bit_acc": 81.2,
              "psnr": 36.8
            },
            "dwtdctsvd": {
              "verified": 1,
              "detected": 8,
              "n": 8,
              "bit_acc": 78.9,
              "psnr": 36.5
            },
            "rivagan": {
              "verified": 0,
              "detected": 5,
              "n": 8,
              "bit_acc": 72.7,
              "psnr": 36.4
            }
          }
        },
        {
          "key": "pip_overlay_crf28",
          "label": "PiP overlay",
          "cells": {
            "unified": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 7.8
            },
            "legacy": {
              "verified": 6,
              "detected": 8,
              "n": 8,
              "bit_acc": 86.3,
              "psnr": 7.8
            },
            "trustmark_q": {
              "verified": 0,
              "detected": 0,
              "n": 8,
              "bit_acc": 54.7,
              "psnr": 7.8
            },
            "pixelseal": {
              "verified": 7,
              "detected": 8,
              "n": 8,
              "bit_acc": 99.2,
              "psnr": 7.8
            },
            "videoseal": {
              "verified": 0,
              "detected": 0,
              "n": 8,
              "bit_acc": 54.3,
              "psnr": 7.8
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 0,
              "n": 8,
              "bit_acc": 50.0,
              "psnr": 7.8
            },
            "rivagan": {
              "verified": 0,
              "detected": 5,
              "n": 8,
              "bit_acc": 69.9,
              "psnr": 7.8
            }
          }
        },
        {
          "key": "unmarker_wash_crf28",
          "label": "Spectral-LPIPS*",
          "cells": {
            "unified": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 35.4
            },
            "legacy": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 35.2
            },
            "trustmark_q": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 35.7
            },
            "pixelseal": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 35.7
            },
            "videoseal": {
              "verified": 3,
              "detected": 7,
              "n": 8,
              "bit_acc": 90.2,
              "psnr": 35.7
            },
            "dwtdctsvd": {
              "verified": 5,
              "detected": 8,
              "n": 8,
              "bit_acc": 98.4,
              "psnr": 35.6
            },
            "rivagan": {
              "verified": 0,
              "detected": 8,
              "n": 8,
              "bit_acc": 83.2,
              "psnr": 35.5
            }
          }
        },
        {
          "key": "bm3d_crf28",
          "label": "BM3D",
          "cells": {
            "unified": {
              "verified": 7,
              "detected": 7,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 37.2
            },
            "legacy": {
              "verified": 7,
              "detected": 8,
              "n": 8,
              "bit_acc": 98.4,
              "psnr": 37.2
            },
            "trustmark_q": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 37.6
            },
            "pixelseal": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 37.6
            },
            "videoseal": {
              "verified": 5,
              "detected": 7,
              "n": 8,
              "bit_acc": 93.0,
              "psnr": 37.6
            },
            "dwtdctsvd": {
              "verified": 1,
              "detected": 8,
              "n": 8,
              "bit_acc": 92.6,
              "psnr": 37.3
            },
            "rivagan": {
              "verified": 0,
              "detected": 8,
              "n": 8,
              "bit_acc": 85.9,
              "psnr": 37.3
            }
          }
        },
        {
          "key": "crf28",
          "label": "H.264 CRF28",
          "cells": {
            "unified": {
              "verified": 7,
              "detected": 7,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 37.3
            },
            "legacy": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 37.2
            },
            "trustmark_q": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 37.6
            },
            "pixelseal": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 37.6
            },
            "videoseal": {
              "verified": 5,
              "detected": 7,
              "n": 8,
              "bit_acc": 92.6,
              "psnr": 37.7
            },
            "dwtdctsvd": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 37.4
            },
            "rivagan": {
              "verified": 0,
              "detected": 8,
              "n": 8,
              "bit_acc": 87.1,
              "psnr": 37.3
            }
          }
        },
        {
          "key": "hevc_crf30",
          "label": "HEVC CRF30",
          "cells": {
            "unified": {
              "verified": 2,
              "detected": 6,
              "n": 8,
              "bit_acc": 65.2,
              "psnr": 37.5
            },
            "legacy": {
              "verified": 4,
              "detected": 8,
              "n": 8,
              "bit_acc": 69.5,
              "psnr": 37.4
            },
            "trustmark_q": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 37.7
            },
            "pixelseal": {
              "verified": 6,
              "detected": 8,
              "n": 8,
              "bit_acc": 98.4,
              "psnr": 37.7
            },
            "videoseal": {
              "verified": 1,
              "detected": 6,
              "n": 8,
              "bit_acc": 84.8,
              "psnr": 37.8
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 6,
              "n": 8,
              "bit_acc": 72.3,
              "psnr": 37.2
            },
            "rivagan": {
              "verified": 0,
              "detected": 6,
              "n": 8,
              "bit_acc": 75.8,
              "psnr": 37.2
            }
          }
        }
      ],
      "totals": {
        "unified": {
          "verified": 79,
          "detected": 84,
          "total": 88
        },
        "legacy": {
          "verified": 79,
          "detected": 88,
          "total": 88
        },
        "trustmark_q": {
          "verified": 63,
          "detected": 68,
          "total": 88
        },
        "pixelseal": {
          "verified": 58,
          "detected": 70,
          "total": 88
        },
        "videoseal": {
          "verified": 22,
          "detected": 44,
          "total": 88
        },
        "dwtdctsvd": {
          "verified": 15,
          "detected": 54,
          "total": 88
        },
        "rivagan": {
          "verified": 0,
          "detected": 45,
          "total": 88
        }
      }
    },
    "qwen": {
      "label": "HTML \u00b7 Qwen (8)",
      "n": 8,
      "rows": [
        {
          "key": "realesrgan_wash_crf28",
          "label": "Real-ESRGAN wash",
          "cells": {
            "unified": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 28.0
            },
            "legacy": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 28.1
            },
            "trustmark_q": {
              "verified": 1,
              "detected": 3,
              "n": 8,
              "bit_acc": 80.9,
              "psnr": 28.1
            },
            "pixelseal": {
              "verified": 0,
              "detected": 3,
              "n": 8,
              "bit_acc": 70.3,
              "psnr": 28.1
            },
            "videoseal": {
              "verified": 0,
              "detected": 1,
              "n": 8,
              "bit_acc": 62.1,
              "psnr": 28.1
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 1,
              "n": 8,
              "bit_acc": 56.2,
              "psnr": 28.0
            },
            "rivagan": {
              "verified": 0,
              "detected": 0,
              "n": 8,
              "bit_acc": 52.3,
              "psnr": 28.0
            }
          }
        },
        {
          "key": "compressai_q3_crf28",
          "label": "CompressAI Q3",
          "cells": {
            "unified": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 32.9
            },
            "legacy": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 32.7
            },
            "trustmark_q": {
              "verified": 7,
              "detected": 8,
              "n": 8,
              "bit_acc": 99.6,
              "psnr": 33.0
            },
            "pixelseal": {
              "verified": 3,
              "detected": 8,
              "n": 8,
              "bit_acc": 96.1,
              "psnr": 33.0
            },
            "videoseal": {
              "verified": 2,
              "detected": 6,
              "n": 8,
              "bit_acc": 88.3,
              "psnr": 32.9
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 6,
              "n": 8,
              "bit_acc": 70.7,
              "psnr": 32.9
            },
            "rivagan": {
              "verified": 0,
              "detected": 0,
              "n": 8,
              "bit_acc": 53.1,
              "psnr": 32.9
            }
          }
        },
        {
          "key": "vae_regen_n01_crf28",
          "label": "SD-VAE (\u03c3=0.1)",
          "cells": {
            "unified": {
              "verified": 6,
              "detected": 7,
              "n": 8,
              "bit_acc": 93.0,
              "psnr": 32.1
            },
            "legacy": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 32.0
            },
            "trustmark_q": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 32.3
            },
            "pixelseal": {
              "verified": 7,
              "detected": 8,
              "n": 8,
              "bit_acc": 99.6,
              "psnr": 32.4
            },
            "videoseal": {
              "verified": 1,
              "detected": 4,
              "n": 8,
              "bit_acc": 84.0,
              "psnr": 32.4
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 6,
              "n": 8,
              "bit_acc": 66.8,
              "psnr": 32.0
            },
            "rivagan": {
              "verified": 0,
              "detected": 2,
              "n": 8,
              "bit_acc": 55.9,
              "psnr": 31.8
            }
          }
        },
        {
          "key": "vae_regen_crf28",
          "label": "SD-VAE (\u03c3=0)",
          "cells": {
            "unified": {
              "verified": 7,
              "detected": 7,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 32.2
            },
            "legacy": {
              "verified": 7,
              "detected": 8,
              "n": 8,
              "bit_acc": 94.1,
              "psnr": 32.1
            },
            "trustmark_q": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 32.5
            },
            "pixelseal": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 32.6
            },
            "videoseal": {
              "verified": 3,
              "detected": 8,
              "n": 8,
              "bit_acc": 92.6,
              "psnr": 32.6
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 6,
              "n": 8,
              "bit_acc": 67.6,
              "psnr": 32.2
            },
            "rivagan": {
              "verified": 0,
              "detected": 2,
              "n": 8,
              "bit_acc": 57.0,
              "psnr": 32.0
            }
          }
        },
        {
          "key": "rot180_crf28",
          "label": "Rotation 180\u00b0",
          "cells": {
            "unified": {
              "verified": 7,
              "detected": 7,
              "n": 8,
              "bit_acc": 94.1,
              "psnr": 11.8
            },
            "legacy": {
              "verified": 7,
              "detected": 8,
              "n": 8,
              "bit_acc": 98.4,
              "psnr": 11.8
            },
            "trustmark_q": {
              "verified": 0,
              "detected": 1,
              "n": 8,
              "bit_acc": 55.1,
              "psnr": 11.8
            },
            "pixelseal": {
              "verified": 0,
              "detected": 0,
              "n": 8,
              "bit_acc": 57.0,
              "psnr": 11.8
            },
            "videoseal": {
              "verified": 1,
              "detected": 4,
              "n": 8,
              "bit_acc": 73.0,
              "psnr": 11.7
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 2,
              "n": 8,
              "bit_acc": 53.5,
              "psnr": 11.7
            },
            "rivagan": {
              "verified": 0,
              "detected": 1,
              "n": 8,
              "bit_acc": 52.0,
              "psnr": 11.7
            }
          }
        },
        {
          "key": "hqdn3d_spatial_crf28",
          "label": "HQDN3D (spatial)",
          "cells": {
            "unified": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 35.1
            },
            "legacy": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 34.8
            },
            "trustmark_q": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 35.4
            },
            "pixelseal": {
              "verified": 2,
              "detected": 6,
              "n": 8,
              "bit_acc": 87.5,
              "psnr": 35.4
            },
            "videoseal": {
              "verified": 2,
              "detected": 4,
              "n": 8,
              "bit_acc": 85.2,
              "psnr": 35.4
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 8,
              "n": 8,
              "bit_acc": 78.5,
              "psnr": 34.9
            },
            "rivagan": {
              "verified": 0,
              "detected": 3,
              "n": 8,
              "bit_acc": 69.1,
              "psnr": 35.1
            }
          }
        },
        {
          "key": "pip_overlay_crf28",
          "label": "PiP overlay",
          "cells": {
            "unified": {
              "verified": 7,
              "detected": 7,
              "n": 8,
              "bit_acc": 93.8,
              "psnr": 7.0
            },
            "legacy": {
              "verified": 5,
              "detected": 8,
              "n": 8,
              "bit_acc": 90.2,
              "psnr": 7.0
            },
            "trustmark_q": {
              "verified": 0,
              "detected": 0,
              "n": 8,
              "bit_acc": 51.6,
              "psnr": 7.0
            },
            "pixelseal": {
              "verified": 6,
              "detected": 8,
              "n": 8,
              "bit_acc": 98.4,
              "psnr": 7.0
            },
            "videoseal": {
              "verified": 0,
              "detected": 0,
              "n": 8,
              "bit_acc": 53.9,
              "psnr": 7.0
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 0,
              "n": 8,
              "bit_acc": 56.2,
              "psnr": 7.0
            },
            "rivagan": {
              "verified": 0,
              "detected": 3,
              "n": 8,
              "bit_acc": 68.8,
              "psnr": 7.0
            }
          }
        },
        {
          "key": "unmarker_wash_crf28",
          "label": "Spectral-LPIPS*",
          "cells": {
            "unified": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 33.9
            },
            "legacy": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 33.5
            },
            "trustmark_q": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 34.1
            },
            "pixelseal": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 34.1
            },
            "videoseal": {
              "verified": 5,
              "detected": 8,
              "n": 8,
              "bit_acc": 98.4,
              "psnr": 34.2
            },
            "dwtdctsvd": {
              "verified": 6,
              "detected": 8,
              "n": 8,
              "bit_acc": 98.4,
              "psnr": 33.9
            },
            "rivagan": {
              "verified": 2,
              "detected": 7,
              "n": 8,
              "bit_acc": 87.5,
              "psnr": 34.0
            }
          }
        },
        {
          "key": "bm3d_crf28",
          "label": "BM3D",
          "cells": {
            "unified": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 35.9
            },
            "legacy": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 35.6
            },
            "trustmark_q": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 36.0
            },
            "pixelseal": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 36.1
            },
            "videoseal": {
              "verified": 5,
              "detected": 8,
              "n": 8,
              "bit_acc": 98.0,
              "psnr": 36.2
            },
            "dwtdctsvd": {
              "verified": 2,
              "detected": 8,
              "n": 8,
              "bit_acc": 93.4,
              "psnr": 35.7
            },
            "rivagan": {
              "verified": 1,
              "detected": 8,
              "n": 8,
              "bit_acc": 89.1,
              "psnr": 35.8
            }
          }
        },
        {
          "key": "crf28",
          "label": "H.264 CRF28",
          "cells": {
            "unified": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 35.9
            },
            "legacy": {
              "verified": 7,
              "detected": 8,
              "n": 8,
              "bit_acc": 98.8,
              "psnr": 35.6
            },
            "trustmark_q": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 36.1
            },
            "pixelseal": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 36.1
            },
            "videoseal": {
              "verified": 7,
              "detected": 8,
              "n": 8,
              "bit_acc": 99.6,
              "psnr": 36.2
            },
            "dwtdctsvd": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 35.7
            },
            "rivagan": {
              "verified": 1,
              "detected": 8,
              "n": 8,
              "bit_acc": 89.5,
              "psnr": 35.9
            }
          }
        },
        {
          "key": "hevc_crf30",
          "label": "HEVC CRF30",
          "cells": {
            "unified": {
              "verified": 2,
              "detected": 5,
              "n": 8,
              "bit_acc": 64.1,
              "psnr": 36.2
            },
            "legacy": {
              "verified": 6,
              "detected": 8,
              "n": 8,
              "bit_acc": 92.2,
              "psnr": 36.0
            },
            "trustmark_q": {
              "verified": 8,
              "detected": 8,
              "n": 8,
              "bit_acc": 100.0,
              "psnr": 36.3
            },
            "pixelseal": {
              "verified": 4,
              "detected": 7,
              "n": 8,
              "bit_acc": 88.7,
              "psnr": 36.4
            },
            "videoseal": {
              "verified": 2,
              "detected": 6,
              "n": 8,
              "bit_acc": 89.1,
              "psnr": 36.4
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 8,
              "n": 8,
              "bit_acc": 73.4,
              "psnr": 35.7
            },
            "rivagan": {
              "verified": 0,
              "detected": 4,
              "n": 8,
              "bit_acc": 71.5,
              "psnr": 35.9
            }
          }
        }
      ],
      "totals": {
        "unified": {
          "verified": 77,
          "detected": 81,
          "total": 88
        },
        "legacy": {
          "verified": 80,
          "detected": 88,
          "total": 88
        },
        "trustmark_q": {
          "verified": 64,
          "detected": 68,
          "total": 88
        },
        "pixelseal": {
          "verified": 54,
          "detected": 72,
          "total": 88
        },
        "videoseal": {
          "verified": 28,
          "detected": 57,
          "total": 88
        },
        "dwtdctsvd": {
          "verified": 16,
          "detected": 61,
          "total": 88
        },
        "rivagan": {
          "verified": 4,
          "detected": 38,
          "total": 88
        }
      }
    },
    "manim": {
      "label": "Manim \u00b7 Cairo (14)",
      "n": 14,
      "rows": [
        {
          "key": "realesrgan_wash_crf28",
          "label": "Real-ESRGAN wash",
          "cells": {
            "unified": {
              "verified": 13,
              "detected": 14,
              "n": 14,
              "bit_acc": 96.2,
              "psnr": 31.4
            },
            "legacy": {
              "verified": 13,
              "detected": 14,
              "n": 14,
              "bit_acc": 96.2,
              "psnr": 31.4
            },
            "trustmark_q": {
              "verified": 0,
              "detected": 2,
              "n": 14,
              "bit_acc": 65.6,
              "psnr": 31.3
            },
            "pixelseal": {
              "verified": 1,
              "detected": 4,
              "n": 14,
              "bit_acc": 68.1,
              "psnr": 31.4
            },
            "videoseal": {
              "verified": 0,
              "detected": 0,
              "n": 14,
              "bit_acc": 62.3,
              "psnr": 31.4
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 0,
              "n": 14,
              "bit_acc": 54.5,
              "psnr": 31.0
            },
            "rivagan": {
              "verified": 0,
              "detected": 0,
              "n": 14,
              "bit_acc": 50.4,
              "psnr": 31.2
            }
          }
        },
        {
          "key": "compressai_q3_crf28",
          "label": "CompressAI Q3",
          "cells": {
            "unified": {
              "verified": 12,
              "detected": 14,
              "n": 14,
              "bit_acc": 94.2,
              "psnr": 35.9
            },
            "legacy": {
              "verified": 12,
              "detected": 14,
              "n": 14,
              "bit_acc": 94.2,
              "psnr": 35.8
            },
            "trustmark_q": {
              "verified": 8,
              "detected": 13,
              "n": 14,
              "bit_acc": 95.8,
              "psnr": 36.0
            },
            "pixelseal": {
              "verified": 7,
              "detected": 14,
              "n": 14,
              "bit_acc": 97.3,
              "psnr": 36.0
            },
            "videoseal": {
              "verified": 3,
              "detected": 8,
              "n": 14,
              "bit_acc": 77.0,
              "psnr": 36.1
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 4,
              "n": 14,
              "bit_acc": 61.4,
              "psnr": 35.8
            },
            "rivagan": {
              "verified": 0,
              "detected": 2,
              "n": 14,
              "bit_acc": 51.6,
              "psnr": 35.6
            }
          }
        },
        {
          "key": "vae_regen_n01_crf28",
          "label": "SD-VAE (\u03c3=0.1)",
          "cells": {
            "unified": {
              "verified": 11,
              "detected": 14,
              "n": 14,
              "bit_acc": 90.4,
              "psnr": 34.8
            },
            "legacy": {
              "verified": 13,
              "detected": 14,
              "n": 14,
              "bit_acc": 96.7,
              "psnr": 34.7
            },
            "trustmark_q": {
              "verified": 14,
              "detected": 14,
              "n": 14,
              "bit_acc": 100.0,
              "psnr": 34.8
            },
            "pixelseal": {
              "verified": 12,
              "detected": 14,
              "n": 14,
              "bit_acc": 97.8,
              "psnr": 34.9
            },
            "videoseal": {
              "verified": 9,
              "detected": 11,
              "n": 14,
              "bit_acc": 93.1,
              "psnr": 34.8
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 11,
              "n": 14,
              "bit_acc": 73.9,
              "psnr": 34.8
            },
            "rivagan": {
              "verified": 0,
              "detected": 3,
              "n": 14,
              "bit_acc": 57.1,
              "psnr": 34.5
            }
          }
        },
        {
          "key": "vae_regen_crf28",
          "label": "SD-VAE (\u03c3=0)",
          "cells": {
            "unified": {
              "verified": 12,
              "detected": 14,
              "n": 14,
              "bit_acc": 92.4,
              "psnr": 34.8
            },
            "legacy": {
              "verified": 13,
              "detected": 14,
              "n": 14,
              "bit_acc": 96.7,
              "psnr": 34.8
            },
            "trustmark_q": {
              "verified": 14,
              "detected": 14,
              "n": 14,
              "bit_acc": 100.0,
              "psnr": 34.9
            },
            "pixelseal": {
              "verified": 12,
              "detected": 14,
              "n": 14,
              "bit_acc": 98.0,
              "psnr": 34.9
            },
            "videoseal": {
              "verified": 9,
              "detected": 14,
              "n": 14,
              "bit_acc": 97.3,
              "psnr": 34.9
            },
            "dwtdctsvd": {
              "verified": 1,
              "detected": 11,
              "n": 14,
              "bit_acc": 75.2,
              "psnr": 34.8
            },
            "rivagan": {
              "verified": 0,
              "detected": 3,
              "n": 14,
              "bit_acc": 59.2,
              "psnr": 34.5
            }
          }
        },
        {
          "key": "rot180_crf28",
          "label": "Rotation 180\u00b0",
          "cells": {
            "unified": {
              "verified": 13,
              "detected": 14,
              "n": 14,
              "bit_acc": 96.7,
              "psnr": 15.5
            },
            "legacy": {
              "verified": 13,
              "detected": 14,
              "n": 14,
              "bit_acc": 96.7,
              "psnr": 15.5
            },
            "trustmark_q": {
              "verified": 0,
              "detected": 0,
              "n": 14,
              "bit_acc": 49.1,
              "psnr": 15.5
            },
            "pixelseal": {
              "verified": 0,
              "detected": 1,
              "n": 14,
              "bit_acc": 53.1,
              "psnr": 15.5
            },
            "videoseal": {
              "verified": 5,
              "detected": 8,
              "n": 14,
              "bit_acc": 80.1,
              "psnr": 15.4
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 0,
              "n": 14,
              "bit_acc": 50.7,
              "psnr": 15.5
            },
            "rivagan": {
              "verified": 0,
              "detected": 2,
              "n": 14,
              "bit_acc": 51.3,
              "psnr": 15.5
            }
          }
        },
        {
          "key": "hqdn3d_spatial_crf28",
          "label": "HQDN3D (spatial)",
          "cells": {
            "unified": {
              "verified": 13,
              "detected": 14,
              "n": 14,
              "bit_acc": 96.7,
              "psnr": 39.5
            },
            "legacy": {
              "verified": 13,
              "detected": 14,
              "n": 14,
              "bit_acc": 96.7,
              "psnr": 39.2
            },
            "trustmark_q": {
              "verified": 7,
              "detected": 13,
              "n": 14,
              "bit_acc": 97.3,
              "psnr": 39.5
            },
            "pixelseal": {
              "verified": 1,
              "detected": 9,
              "n": 14,
              "bit_acc": 85.9,
              "psnr": 39.6
            },
            "videoseal": {
              "verified": 3,
              "detected": 7,
              "n": 14,
              "bit_acc": 81.7,
              "psnr": 39.6
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 12,
              "n": 14,
              "bit_acc": 71.9,
              "psnr": 39.4
            },
            "rivagan": {
              "verified": 0,
              "detected": 4,
              "n": 14,
              "bit_acc": 60.0,
              "psnr": 39.0
            }
          }
        },
        {
          "key": "pip_overlay_crf28",
          "label": "PiP overlay",
          "cells": {
            "unified": {
              "verified": 13,
              "detected": 14,
              "n": 14,
              "bit_acc": 96.2,
              "psnr": 12.2
            },
            "legacy": {
              "verified": 9,
              "detected": 12,
              "n": 14,
              "bit_acc": 80.4,
              "psnr": 12.2
            },
            "trustmark_q": {
              "verified": 0,
              "detected": 0,
              "n": 14,
              "bit_acc": 50.4,
              "psnr": 12.2
            },
            "pixelseal": {
              "verified": 11,
              "detected": 14,
              "n": 14,
              "bit_acc": 99.1,
              "psnr": 12.2
            },
            "videoseal": {
              "verified": 0,
              "detected": 0,
              "n": 14,
              "bit_acc": 53.6,
              "psnr": 12.2
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 0,
              "n": 14,
              "bit_acc": 52.9,
              "psnr": 12.2
            },
            "rivagan": {
              "verified": 0,
              "detected": 3,
              "n": 14,
              "bit_acc": 61.2,
              "psnr": 12.2
            }
          }
        },
        {
          "key": "unmarker_wash_crf28",
          "label": "Spectral-LPIPS*",
          "cells": {
            "unified": {
              "verified": 13,
              "detected": 14,
              "n": 14,
              "bit_acc": 96.7,
              "psnr": 35.1
            },
            "legacy": {
              "verified": 13,
              "detected": 14,
              "n": 14,
              "bit_acc": 96.7,
              "psnr": 34.9
            },
            "trustmark_q": {
              "verified": 14,
              "detected": 14,
              "n": 14,
              "bit_acc": 100.0,
              "psnr": 35.3
            },
            "pixelseal": {
              "verified": 14,
              "detected": 14,
              "n": 14,
              "bit_acc": 100.0,
              "psnr": 35.3
            },
            "videoseal": {
              "verified": 9,
              "detected": 14,
              "n": 14,
              "bit_acc": 98.4,
              "psnr": 35.3
            },
            "dwtdctsvd": {
              "verified": 5,
              "detected": 12,
              "n": 14,
              "bit_acc": 87.7,
              "psnr": 35.4
            },
            "rivagan": {
              "verified": 0,
              "detected": 10,
              "n": 14,
              "bit_acc": 71.0,
              "psnr": 35.1
            }
          }
        },
        {
          "key": "bm3d_crf28",
          "label": "BM3D",
          "cells": {
            "unified": {
              "verified": 13,
              "detected": 13,
              "n": 14,
              "bit_acc": 97.3,
              "psnr": 40.0
            },
            "legacy": {
              "verified": 13,
              "detected": 13,
              "n": 14,
              "bit_acc": 97.3,
              "psnr": 39.6
            },
            "trustmark_q": {
              "verified": 14,
              "detected": 14,
              "n": 14,
              "bit_acc": 100.0,
              "psnr": 40.2
            },
            "pixelseal": {
              "verified": 13,
              "detected": 14,
              "n": 14,
              "bit_acc": 99.3,
              "psnr": 40.2
            },
            "videoseal": {
              "verified": 9,
              "detected": 14,
              "n": 14,
              "bit_acc": 97.5,
              "psnr": 40.3
            },
            "dwtdctsvd": {
              "verified": 1,
              "detected": 12,
              "n": 14,
              "bit_acc": 81.2,
              "psnr": 39.9
            },
            "rivagan": {
              "verified": 0,
              "detected": 12,
              "n": 14,
              "bit_acc": 73.7,
              "psnr": 39.5
            }
          }
        },
        {
          "key": "crf28",
          "label": "H.264 CRF28",
          "cells": {
            "unified": {
              "verified": 13,
              "detected": 14,
              "n": 14,
              "bit_acc": 96.7,
              "psnr": 40.0
            },
            "legacy": {
              "verified": 13,
              "detected": 14,
              "n": 14,
              "bit_acc": 96.7,
              "psnr": 39.6
            },
            "trustmark_q": {
              "verified": 14,
              "detected": 14,
              "n": 14,
              "bit_acc": 100.0,
              "psnr": 40.2
            },
            "pixelseal": {
              "verified": 13,
              "detected": 14,
              "n": 14,
              "bit_acc": 99.6,
              "psnr": 40.2
            },
            "videoseal": {
              "verified": 8,
              "detected": 14,
              "n": 14,
              "bit_acc": 98.4,
              "psnr": 40.3
            },
            "dwtdctsvd": {
              "verified": 12,
              "detected": 12,
              "n": 14,
              "bit_acc": 92.6,
              "psnr": 40.1
            },
            "rivagan": {
              "verified": 0,
              "detected": 12,
              "n": 14,
              "bit_acc": 74.8,
              "psnr": 39.5
            }
          }
        },
        {
          "key": "hevc_crf30",
          "label": "HEVC CRF30",
          "cells": {
            "unified": {
              "verified": 9,
              "detected": 14,
              "n": 14,
              "bit_acc": 83.7,
              "psnr": 40.4
            },
            "legacy": {
              "verified": 11,
              "detected": 14,
              "n": 14,
              "bit_acc": 91.7,
              "psnr": 40.1
            },
            "trustmark_q": {
              "verified": 14,
              "detected": 14,
              "n": 14,
              "bit_acc": 100.0,
              "psnr": 40.6
            },
            "pixelseal": {
              "verified": 11,
              "detected": 13,
              "n": 14,
              "bit_acc": 96.9,
              "psnr": 40.7
            },
            "videoseal": {
              "verified": 5,
              "detected": 12,
              "n": 14,
              "bit_acc": 92.2,
              "psnr": 40.9
            },
            "dwtdctsvd": {
              "verified": 0,
              "detected": 6,
              "n": 14,
              "bit_acc": 65.6,
              "psnr": 40.1
            },
            "rivagan": {
              "verified": 0,
              "detected": 6,
              "n": 14,
              "bit_acc": 65.6,
              "psnr": 39.9
            }
          }
        }
      ],
      "totals": {
        "unified": {
          "verified": 135,
          "detected": 153,
          "total": 154
        },
        "legacy": {
          "verified": 136,
          "detected": 151,
          "total": 154
        },
        "trustmark_q": {
          "verified": 99,
          "detected": 112,
          "total": 154
        },
        "pixelseal": {
          "verified": 95,
          "detected": 125,
          "total": 154
        },
        "videoseal": {
          "verified": 60,
          "detected": 102,
          "total": 154
        },
        "dwtdctsvd": {
          "verified": 19,
          "detected": 80,
          "total": 154
        },
        "rivagan": {
          "verified": 0,
          "detected": 57,
          "total": 154
        }
      }
    }
  },
  "sign_tests": {
    "legacy": {
      "wins": 3,
      "losses": 10,
      "ties": 17,
      "p": 0.09228515625
    },
    "videoseal": {
      "wins": 27,
      "losses": 2,
      "ties": 1,
      "p": 1.6242265701293945e-06
    },
    "pixelseal": {
      "wins": 27,
      "losses": 3,
      "ties": 0,
      "p": 8.430331945419312e-06
    },
    "trustmark_q": {
      "wins": 27,
      "losses": 3,
      "ties": 0,
      "p": 8.430331945419312e-06
    },
    "rivagan": {
      "wins": 29,
      "losses": 0,
      "ties": 1,
      "p": 3.725290298461914e-09
    },
    "dwtdctsvd": {
      "wins": 29,
      "losses": 1,
      "ties": 0,
      "p": 5.774199962615967e-08
    }
  },
  "flatvar": {
    "unified": 0.00423,
    "legacy": 0.00425,
    "trustmark_q": 0.10051,
    "pixelseal": 0.04141,
    "videoseal": 0.01716,
    "dwtdctsvd": 0.00266,
    "rivagan": 0.03494
  },
  "speed": {
    "fixed_105": {
      "verified": 0,
      "detected": 0,
      "exact": 0,
      "n": 30
    },
    "asym_4095": {
      "cutoff": 3.2972,
      "verified": 13,
      "detected": 16,
      "exact": 27,
      "n": 30
    },
    "sym_32768": {
      "cutoff": 3.427,
      "verified": 27,
      "detected": 30,
      "exact": 27,
      "n": 30
    },
    "unseen_speeds": [
      {
        "speed": "0.95\u00d7",
        "key": "0.95x",
        "verified": 28,
        "n": 30,
        "mae": 0.0018
      },
      {
        "speed": "1.03\u00d7",
        "key": "1.03x",
        "verified": 26,
        "n": 30,
        "mae": 0.0035
      },
      {
        "speed": "1.05\u00d7",
        "key": "1.05x",
        "verified": 27,
        "n": 30,
        "mae": 0.0042
      },
      {
        "speed": "1.08\u00d7",
        "key": "1.08x",
        "verified": 23,
        "n": 30,
        "mae": 0.0059
      }
    ],
    "cuda": {
      "cpu_s": 29.64,
      "gpu_matched_s": 0.761,
      "gpu_all30_s": 0.709,
      "speedup_matched": 38.97,
      "speedup_all30": 41.79,
      "max_drift": 0.0,
      "vram_mib": 839.0
    }
  },
  "e2e": [
    {
      "name": "Clean Render (No WM)",
      "sec": 26.01,
      "measured": true,
      "tag": "Baseline"
    },
    {
      "name": "RenderMark",
      "sec": 33.92,
      "measured": true,
      "tag": "+6.85 ms/frame"
    },
    {
      "name": "VideoSeal",
      "sec": 83.94,
      "measured": false,
      "tag": "2.5\u00d7 slower (est.)"
    },
    {
      "name": "PixelSeal",
      "sec": 90.27,
      "measured": false,
      "tag": "2.7\u00d7 slower (est.)"
    },
    {
      "name": "TrustMark-Q",
      "sec": 98.42,
      "measured": false,
      "tag": "2.9\u00d7 slower (est.)"
    },
    {
      "name": "RivaGAN",
      "sec": 392.71,
      "measured": false,
      "tag": "11.6\u00d7 slower (est.)"
    },
    {
      "name": "DWT-DCT-SVD",
      "sec": 1095.9,
      "measured": false,
      "tag": "32.3\u00d7 slower (est.)"
    }
  ],
  "ablation": {
    "global_ch1_on": {
      "psnr_cm": 47.88,
      "psnr_nom": 39.46,
      "bg_dtlab": 0.6388,
      "flicker": 0.00228,
      "deflicker": 1,
      "crf28": 8,
      "crop_color": 7,
      "n": 8
    },
    "object_ch1_on": {
      "psnr_cm": 54.05,
      "psnr_nom": 40.84,
      "bg_dtlab": 0.0311,
      "flicker": 0.00057,
      "deflicker": 6,
      "crf28": 6,
      "crop_color": 6,
      "n": 8
    },
    "global_ch1_off": {
      "psnr_cm": 47.88,
      "psnr_nom": 47.81,
      "bg_dtlab": 0.6384,
      "flicker": 0.00228,
      "deflicker": 1,
      "crf28": 8,
      "crop_color": 8,
      "n": 8
    },
    "object_ch1_off": {
      "psnr_cm": 54.06,
      "psnr_nom": 53.76,
      "bg_dtlab": 0.0311,
      "flicker": 0.00058,
      "deflicker": 7,
      "crf28": 7,
      "crop_color": 5,
      "n": 8
    }
  },
  "loso": {
    "groups": 24,
    "unchanged": "28/28",
    "wrong_key_fpr": "0.990% (208/21,000)",
    "clean_fp": "0/30",
    "html_to_manim": "1.082% (0/14 clean FP)",
    "manim_to_html": "0.938% (0/16 clean FP)"
  },
  "unmarker_adapted": {
    "unified": 3,
    "legacy": 3,
    "videoseal": 3,
    "pixelseal": 6,
    "trustmark_q": 6,
    "dwtdctsvd": 2,
    "rivagan": 0,
    "n": 6,
    "mean_psnr": 33.76,
    "mean_lpips": 0.0296
  },
  "duel_scenes": [
    {
      "id": "prism_fourier",
      "scene": "frontier/gemini_02_prism_fourier",
      "title": "Prism Optics \u00b7 Fourier Synthesis",
      "engine": "HTML / SVG / JS",
      "frame": 120,
      "route": "object_zero_mean",
      "metrics": {
        "unified": {
          "psnr": 58.37,
          "flat_var": 0.0,
          "bg_dtlab": 0.031461,
          "bg_max_abs": 2
        }
      }
    },
    {
      "id": "transformer_route",
      "scene": "frontier/gemini_03_transformer_routing",
      "title": "Neural Routing \u00b7 Attention Flow",
      "engine": "HTML / SVG / JS",
      "frame": 120,
      "route": "object_zero_mean",
      "metrics": {
        "unified": {
          "psnr": 49.68,
          "flat_var": 0.0,
          "bg_dtlab": 0.234367,
          "bg_max_abs": 2
        }
      }
    },
    {
      "id": "fourier_rose",
      "scene": "frontier/gemini_04_manim_fourier_rose",
      "title": "Manim Calculus \u00b7 Fourier Epicycles",
      "engine": "Manim / Cairo",
      "frame": 120,
      "route": "object_zero_mean",
      "metrics": {
        "unified": {
          "psnr": 55.75,
          "flat_var": 0.0,
          "bg_dtlab": 0.02203,
          "bg_max_abs": 3
        }
      }
    }
  ]
};
