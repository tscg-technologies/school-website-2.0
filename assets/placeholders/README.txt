================================================================================
SCHOOL WEBSITE — IMAGE PLACEHOLDER GUIDE & GOOGLE FLOW PROMPTS
================================================================================

This project uses exactly 8 unique CSS-based image placeholders across all 10 HTML pages.
Each placeholder has a designated class, aspect ratio, suggested generation dimension,
and an optimized AI prompt crafted for Google Flow / Imagen.

When you generate the images in Google Flow, place them into this directory (or any subfolder)
and share the image paths so we can update the HTML image replacement points.

--------------------------------------------------------------------------------
1. PLACEHOLDER: school-hero-placeholder
--------------------------------------------------------------------------------
* Location: Homepage Hero (index.html)
* Aspect Ratio: 16:9
* Recommended Dimensions: 1920 x 1080 px (or 1600 x 900 px)
* Purpose: Striking wide-angle hero visual of an inspiring, modern Indian school campus
* Prompt for Google Flow:
  "Cinematic, architectural wide-angle exterior view of a modern, premium school campus in India during golden hour. Contemporary architectural building with warm aubergine and subtle terracotta accents, expansive manicured green lawns, clean pathways, and a few cheerful Indian school students in smart, tidy uniforms walking together with backpacks. Soft warm sunlight, clear blue sky, lush trees, prestigious academic atmosphere, photorealistic, 8k resolution, shot on 35mm lens, high dynamic range."

--------------------------------------------------------------------------------
2. PLACEHOLDER: school-campus-placeholder
--------------------------------------------------------------------------------
* Location: About Us, School Story, Gallery (about.html, gallery.html)
* Aspect Ratio: 16:10 or 3:2
* Recommended Dimensions: 1200 x 800 px
* Purpose: Showcasing the school's central building, courtyard, and eco-friendly grounds
* Prompt for Google Flow:
  "Eye-level architectural photograph of a prestigious Indian school courtyard and main academic building. Symmetrical design, wide verandas, lush green palm trees, paved clean walkways, bright natural daylight, elegant signage in English, welcoming educational campus atmosphere, clean aesthetic, photorealistic, hyper-detailed, architectural photography, shot on Sony A7R IV."

--------------------------------------------------------------------------------
3. PLACEHOLDER: school-classroom-placeholder
--------------------------------------------------------------------------------
* Location: Curriculum, Facilities, Gallery (curriculum.html, facilities.html, gallery.html)
* Aspect Ratio: 16:10 or 4:3
* Recommended Dimensions: 1200 x 800 px
* Purpose: Contemporary smart classroom with engaged learners and interactive digital panel
* Prompt for Google Flow:
  "Bright, modern smart classroom interior in an Indian school. Indian students of primary and middle school age seated comfortably at ergonomic curved wooden desks, attentively participating in an interactive lesson. An educator pointing towards an interactive smart digital display screen on the wall. Large glass windows with natural sunlight pouring in, neat colorful educational charts on cork boards, vibrant yet calm academic atmosphere, shallow depth of field, photorealistic, 8k."

--------------------------------------------------------------------------------
4. PLACEHOLDER: school-learning-placeholder
--------------------------------------------------------------------------------
* Location: Academic Programs, Mentorship, Teaching Principles (academics.html, faculty.html)
* Aspect Ratio: 16:10 or 4:3
* Recommended Dimensions: 1200 x 800 px
* Purpose: Close-up collaborative learning, group science/math discovery activity
* Prompt for Google Flow:
  "Close-up candid photograph of three diverse Indian school students (boys and girls) collaborating closely over an educational STEM project table. They are examining a model globe, geometric shapes, and notebooks with smiles of discovery. Warm, supportive classroom lighting, soft blurred background, high detail on smiling expressions, genuine curiosity, natural colors, professional school documentary photography, 50mm f/1.8 lens."

--------------------------------------------------------------------------------
5. PLACEHOLDER: school-facilities-placeholder
--------------------------------------------------------------------------------
* Location: Facilities Overview, Laboratory, Gallery (facilities.html, gallery.html)
* Aspect Ratio: 16:10 or 3:2
* Recommended Dimensions: 1200 x 800 px
* Purpose: State-of-the-art school science laboratory
* Prompt for Google Flow:
  "Spacious, ultra-clean school science laboratory in a modern Indian institution. Granite-top lab benches equipped with optical microscopes, glass beakers with colorful non-toxic liquid solutions, periodic table wall mural in aubergine and warm tones, safety goggles stations, bright LED ceiling illumination, pristine and organized scientific research environment, photorealistic, architectural interior photography."

--------------------------------------------------------------------------------
6. PLACEHOLDER: school-library-placeholder
--------------------------------------------------------------------------------
* Location: Library & Reading Zone Spotlight (facilities.html)
* Aspect Ratio: 16:10 or 4:3
* Recommended Dimensions: 1200 x 800 px
* Purpose: Serene library, wooden bookshelves, quiet reading corner
* Prompt for Google Flow:
  "Warm, welcoming modern school library in India. Tall floor-to-ceiling wooden bookshelves neatly organized with books, cozy cushioned reading pods, soft ambient lighting, clean study tables with neat study lamps. A few Indian school students quietly reading and browsing bookshelves. Peaceful, scholarly, dignified atmosphere, warm wood tones, photorealistic, interior design photography."

--------------------------------------------------------------------------------
7. PLACEHOLDER: school-sports-placeholder
--------------------------------------------------------------------------------
* Location: Sports, Athletics Field, Gallery (activities.html, gallery.html, index.html)
* Aspect Ratio: 16:10 or 3:2
* Recommended Dimensions: 1200 x 800 px
* Purpose: Outdoor athletics grounds, track, and student team activity
* Prompt for Google Flow:
  "Dynamic, wide-angle outdoor photograph of an Indian school sports complex and grass football turf. Students in sports team athletic jerseys playing and running on the lush green field during a sunny afternoon. Clean running track perimeter, basketball court visible in background, stadium seating steps, energetic athletic atmosphere, natural motion blur on soccer ball, crisp focus on players, sports action photography, 70-200mm lens."

--------------------------------------------------------------------------------
8. PLACEHOLDER: school-events-placeholder
--------------------------------------------------------------------------------
* Location: Annual Events, Cultural Celebrations, Auditorium (gallery.html, index.html)
* Aspect Ratio: 16:10 or 3:2
* Recommended Dimensions: 1200 x 800 px
* Purpose: Annual day, cultural stage showcase, auditorium event
* Prompt for Google Flow:
  "Vibrant wide-stage photograph of a school cultural celebration inside a grand modern auditorium in India. Indian students performing an expressive traditional and contemporary cultural dance in vibrant colorful costumes on a polished wooden stage with warm theatrical spotlights. Audience of proud parents and teachers clapping in the softly lit auditorium hall, joyous celebration, grand celebratory educational event, cinematic lighting, photorealistic."

================================================================================
HOW TO REPLACE PLACEHOLDERS WITH YOUR GENERATED IMAGES:
================================================================================
In each HTML file, look for the comment:
`<!-- IMAGE REPLACEMENT: Insert generated image here (data-placeholder="...") -->`

To replace with an image, you can simply insert an `<img>` tag inside the
`.placeholder-wrapper`, for example:
```html
<div class="placeholder-wrapper">
  <img src="assets/placeholders/hero.jpg" alt="Inspiring Academic Community" class="school-hero-placeholder" style="object-fit:cover; width:100%; height:460px;">
</div>
```
Or you can tell me the filenames and I will update them all automatically for you!
================================================================================
