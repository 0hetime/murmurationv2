# Icône de l'application

Pour créer une icône .ico pour Windows, vous pouvez utiliser un des outils suivants :

## Option 1 : Générateur en ligne
- https://www.icoconverter.com/
- https://convertio.co/png-ico/

Créez une image PNG de 512x512 pixels avec votre design, puis convertissez-la en .ico avec plusieurs résolutions (16x16, 32x32, 48x48, 256x256).

## Option 2 : Outil en ligne de commande

Installez ImageMagick:
```bash
# Windows (avec Chocolatey)
choco install imagemagick

# Linux
sudo apt-get install imagemagick
```

Puis convertissez :
```bash
convert icon.png -define icon:auto-resize=256,128,64,48,32,16 icon.ico
```

## Option 3 : Outil Node.js

```bash
npm install -g png-to-ico
png-to-ico icon.png > icon.ico
```

## Design recommandé

Pour une application de murmuration d'oiseaux :
- Utilisez une silhouette d'oiseaux en vol
- Couleurs : bleu foncé/noir avec des touches de bleu clair
- Style minimaliste et moderne
- Assurez-vous que l'icône est lisible à 16x16 pixels

Une fois créée, placez le fichier `icon.ico` dans ce dossier `build/`.
