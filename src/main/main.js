const { app, BrowserWindow, Menu, dialog, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;

// Créer la fenêtre principale
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 700,
    title: 'Murmuration - Simulation 3D',
    icon: path.join(__dirname, '../../build/icon.ico'),
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true
    },
    backgroundColor: '#1a1a1a',
    show: false
  });

  // Charger l'application
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:3000');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, 'index.html'));
  }

  // Afficher la fenêtre quand elle est prête
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  // Créer le menu de l'application
  createMenu();

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Créer le menu Windows
function createMenu() {
  const template = [
    {
      label: 'Fichier',
      submenu: [
        {
          label: 'Nouvelle Simulation',
          accelerator: 'CmdOrCtrl+N',
          click: () => {
            mainWindow.webContents.send('reset-simulation');
          }
        },
        {
          label: 'Ouvrir Configuration...',
          accelerator: 'CmdOrCtrl+O',
          click: async () => {
            const result = await dialog.showOpenDialog(mainWindow, {
              title: 'Ouvrir une configuration',
              defaultPath: app.getPath('documents'),
              filters: [
                { name: 'Configuration Murmuration', extensions: ['json'] },
                { name: 'Tous les fichiers', extensions: ['*'] }
              ],
              properties: ['openFile']
            });

            if (!result.canceled && result.filePaths.length > 0) {
              try {
                const configData = fs.readFileSync(result.filePaths[0], 'utf8');
                const config = JSON.parse(configData);
                mainWindow.webContents.send('load-configuration', config);
              } catch (error) {
                dialog.showErrorBox('Erreur', 'Impossible de charger la configuration: ' + error.message);
              }
            }
          }
        },
        {
          label: 'Enregistrer Configuration...',
          accelerator: 'CmdOrCtrl+S',
          click: () => {
            mainWindow.webContents.send('save-configuration-request');
          }
        },
        { type: 'separator' },
        {
          label: 'Exporter Screenshot...',
          accelerator: 'CmdOrCtrl+E',
          click: () => {
            mainWindow.webContents.send('export-screenshot');
          }
        },
        {
          label: 'Exporter Séquence d\'Images...',
          click: () => {
            mainWindow.webContents.send('export-sequence');
          }
        },
        { type: 'separator' },
        {
          label: 'Quitter',
          accelerator: 'Alt+F4',
          click: () => {
            app.quit();
          }
        }
      ]
    },
    {
      label: 'Édition',
      submenu: [
        {
          label: 'Préférences',
          click: () => {
            mainWindow.webContents.send('open-preferences');
          }
        }
      ]
    },
    {
      label: 'Affichage',
      submenu: [
        {
          label: 'Basculer Plein Écran',
          accelerator: 'F11',
          click: () => {
            const isFullScreen = mainWindow.isFullScreen();
            mainWindow.setFullScreen(!isFullScreen);
          }
        },
        {
          label: 'Actualiser',
          accelerator: 'CmdOrCtrl+R',
          click: () => {
            mainWindow.reload();
          }
        },
        { type: 'separator' },
        {
          label: 'Panneau de Contrôle',
          type: 'checkbox',
          checked: true,
          click: (menuItem) => {
            mainWindow.webContents.send('toggle-control-panel', menuItem.checked);
          }
        },
        {
          label: 'Statistiques Performance',
          type: 'checkbox',
          checked: false,
          click: (menuItem) => {
            mainWindow.webContents.send('toggle-stats', menuItem.checked);
          }
        }
      ]
    },
    {
      label: 'Simulation',
      submenu: [
        {
          label: 'Démarrer/Pause',
          accelerator: 'Space',
          click: () => {
            mainWindow.webContents.send('toggle-simulation');
          }
        },
        {
          label: 'Réinitialiser',
          accelerator: 'R',
          click: () => {
            mainWindow.webContents.send('reset-simulation');
          }
        },
        { type: 'separator' },
        {
          label: 'Motifs Prédéfinis',
          submenu: [
            {
              label: 'Spirale',
              click: () => mainWindow.webContents.send('apply-pattern', 'spiral')
            },
            {
              label: 'Vague',
              click: () => mainWindow.webContents.send('apply-pattern', 'wave')
            },
            {
              label: 'Sphère',
              click: () => mainWindow.webContents.send('apply-pattern', 'sphere')
            },
            {
              label: 'Tornade',
              click: () => mainWindow.webContents.send('apply-pattern', 'tornado')
            },
            {
              label: 'Aléatoire',
              click: () => mainWindow.webContents.send('apply-pattern', 'random')
            }
          ]
        }
      ]
    },
    {
      label: 'Aide',
      submenu: [
        {
          label: 'Documentation',
          click: () => {
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'Documentation',
              message: 'Raccourcis clavier',
              detail:
                'Espace : Démarrer/Pause la simulation\n' +
                'R : Réinitialiser\n' +
                'F11 : Plein écran\n' +
                'Ctrl+S : Sauvegarder configuration\n' +
                'Ctrl+O : Ouvrir configuration\n' +
                'Ctrl+E : Exporter screenshot\n\n' +
                'Souris :\n' +
                'Clic gauche + glisser : Rotation\n' +
                'Molette : Zoom\n' +
                'Clic droit + glisser : Panoramique'
            });
          }
        },
        { type: 'separator' },
        {
          label: 'À propos',
          click: () => {
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'À propos de Murmuration',
              message: 'Murmuration v1.0.0',
              detail:
                'Simulation et visualisation 3D de murmurations d\'oiseaux\n\n' +
                'Technologies:\n' +
                '- Electron\n' +
                '- React\n' +
                '- Three.js\n\n' +
                'Algorithmes de flocking basés sur les règles de Reynolds:\n' +
                '- Séparation\n' +
                '- Alignement\n' +
                '- Cohésion\n\n' +
                '© 2024 Murmuration Team'
            });
          }
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

// Gestionnaire pour sauvegarder une configuration
ipcMain.on('save-configuration', async (event, config) => {
  const result = await dialog.showSaveDialog(mainWindow, {
    title: 'Enregistrer la configuration',
    defaultPath: path.join(app.getPath('documents'), 'murmuration-config.json'),
    filters: [
      { name: 'Configuration Murmuration', extensions: ['json'] },
      { name: 'Tous les fichiers', extensions: ['*'] }
    ]
  });

  if (!result.canceled) {
    try {
      fs.writeFileSync(result.filePath, JSON.stringify(config, null, 2));
      dialog.showMessageBox(mainWindow, {
        type: 'info',
        title: 'Succès',
        message: 'Configuration sauvegardée avec succès!'
      });
    } catch (error) {
      dialog.showErrorBox('Erreur', 'Impossible de sauvegarder la configuration: ' + error.message);
    }
  }
});

// Gestionnaire pour exporter un screenshot
ipcMain.on('export-screenshot-data', async (event, dataUrl) => {
  const result = await dialog.showSaveDialog(mainWindow, {
    title: 'Exporter Screenshot',
    defaultPath: path.join(app.getPath('pictures'), `murmuration-${Date.now()}.png`),
    filters: [
      { name: 'Images PNG', extensions: ['png'] },
      { name: 'Tous les fichiers', extensions: ['*'] }
    ]
  });

  if (!result.canceled) {
    try {
      const base64Data = dataUrl.replace(/^data:image\/png;base64,/, '');
      fs.writeFileSync(result.filePath, base64Data, 'base64');
      dialog.showMessageBox(mainWindow, {
        type: 'info',
        title: 'Succès',
        message: 'Screenshot exporté avec succès!'
      });
    } catch (error) {
      dialog.showErrorBox('Erreur', 'Impossible d\'exporter le screenshot: ' + error.message);
    }
  }
});

// Événements de l'application
app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
