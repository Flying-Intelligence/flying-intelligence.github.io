# UAV-CinePilot Website Entry

Updated on 2026-11-25. Author order follows the supplied author record; no
corresponding-author or equal-contribution symbols are added. The venue/status
field is intentionally empty, matching the Make PI0.5 Learn to Call Astra entry.
External publication, project and GitHub URLs remain empty. The optional
`projectPath` links to the repository's own `projects/uav-cinepilot/index.html`.

## Project Page

The standalone academic project page contains the research overview, authors
and affiliations, task taxonomy, dataset composition, collection/learning
pipeline, six evaluation metrics, the manuscript's nine-policy result table,
and separate expert/model recordings. Paper and code buttons are not displayed
until approved external destinations exist.

Its organization follows the overview/demonstration/method/results progression
of the referenced UAV-Track VLA project page. Text, branding and result claims
are not copied. Existing team-site navigation and layout remain intact.

## Figures

`UAV-CinePilot.png`, `UAV-CinePilot-data.png` and `UAV-CinePilot-pipeline.png`
are rasterized from the manuscript's three figures with Poppler's `-cropbox`.
This respects their existing PDF content boxes rather than including the much
larger slide MediaBox. No scientific content is cropped out or regenerated.
The new entry uses contained thumbnails to preserve the complete diagram.

## Independent Videos

| Kind | Subject and task | Website asset |
| --- | --- | --- |
| Expert | Moving-vehicle orbit / PLE_DAY418 | `uav-cinepilot.mp4` |
| Expert | Rear follow / ProceduralEcosystem | `uav-cinepilot-expert-follow.mp4` |
| Expert | Person descent / Coast | `uav-cinepilot-expert-descend.mp4` |
| Expert | Person fly-over / Town01 | `uav-cinepilot-expert-flyover.mp4` |
| Expert | Side follow and pull away / PLE_DAY418 | `uav-cinepilot-expert-side-pullaway.mp4` |
| Model | PI0.5 / rear follow | `uav-cinepilot-pi05-follow.mp4` |
| Model | PI0.5 / moving orbit | `uav-cinepilot-pi05-orbit.mp4` |
| Model | Diffusion Policy / moving orbit | `uav-cinepilot-dp-orbit.mp4` |

Each file is a complete individual source recording, encoded as H264/yuv420p
with the full 4:3 camera view. Source playback timing is retained, with a 15 fps
output and an identifying caption band outside the image. Videos are not joined
into a montage. The previous montage filename now contains the independent
expert orbit recording; no redundant concatenation is retained.

`projects/uav-cinepilot/media.json` lists only public website asset paths,
demonstration/model categories and durations. Internal recording identities,
training identifiers and source-storage details are not included in this site.
Each video has its own local poster.
Only one video plays at once, and offscreen players pause.

Expert recordings demonstrate the collection controller, not a learned policy.
They come from the existing three-view showcase, whose source documentation
records demonstration-specific overrides; they are not new training episodes.
Only onboard views are used. Model recordings come from the fixed 41-case
review subset, originally selected by case ID rather than success.

The two orbit model examples use the same task and initial conditions; the
expert examples come from different episodes and are not a matched comparison.
Evaluation pauses simulation during inference. These recordings are qualitative
evidence, not real-time inference measurements or aggregate success claims.
The results table separately reproduces the manuscript's nine-policy scores.

## Integration

`papers-data.js` retains the original nine records unchanged and appends this
work. Homepage, Publication, direction and author renderers recognize the
optional local `projectPath`; older entries retain their existing URL behavior.
The optional `thumbnailFit` changes only this entry's thumbnail fit. No member
records, deployment workflows or scientific experiment files are modified.
