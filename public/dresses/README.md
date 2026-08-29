# 📸 How to Upload Your Dress Images

## Where to put images

Put all dress photos in this folder:

```
frontend/public/dresses/
```

## Image format rules

| Requirement | Detail |
|-------------|--------|
| **Format** | JPG or PNG (or WEBP) |
| **Recommended size** | 800 x 1000 pixels (portrait, 4:5 ratio) |
| **Max size** | Keep under 500 KB per image for fast loading |
| **Background** | Plain / studio background looks best |
| **Orientation** | Portrait (vertical) only |

## File naming

Use short, clean names (no spaces, lowercase):

```
dresses/
├── aurora.jpg        ✓
├── shaheen.jpg       ✓
├── my-fancy-dress.jpg  ✓ (dashes ok)
├── my dress 1.jpg      ✗ (spaces)
└── DSC_0342.JPG        ✗ (camera names)
```

## After uploading — register the dress in the catalog

Open this file:

```
frontend/src/data/dresses.js
```

Copy one dress block and edit it:

```js
{
  id: 'dress-9',                    // must be unique
  name: 'Your Dress Name',
  image: '/dresses/your-image.jpg', // must match file you uploaded
  price: 15000,                     // in PKR
  category: 'evening',              // bridal | evening | formal | casual | men
  desc: 'Short description of the dress',
  featured: true,                   // true = shows on home page
},
```

Categories you can use: `bridal`, `evening`, `formal`, `casual`, `men`

The website reloads automatically — your new dress will appear right away.

## Current placeholder images

The 8 placeholder SVG images in the folder will be replaced by your real photos.
Delete the placeholder `.svg` files once you add real photos with the same base
name (e.g. replace `aurora.svg` by uploading `aurora.jpg`).

If you keep the SVG name in `dresses.js`, just replace the file content with your
photo of the same name.
