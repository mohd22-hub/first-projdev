const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();

app.use(cors());
app.use(express.json());

app.post('/api/contact', (req, res) => {
  const { name, phone, message } = req.body;
    console.log('وصلت رسالة جديدة:', name, phone, message);

      const newMsg = { name, phone, message, date: new Date().toString() };

        let all = [];
          if (fs.existsSync('messages.json')) {
              all = JSON.parse(fs.readFileSync('messages.json'));
                }
                  all.push(newMsg);
                    fs.writeFileSync('messages.json', JSON.stringify(all, null, 2));

                      res.json({ success: true, msg: 'وصلت رسالتك ✅' });
                      });

                      app.get('/', (req, res) => {
                        res.send('السيرفر شغال! ✅');
                        });

                        app.listen(3000, () => {
                          console.log('السيرفر شغال على http://localhost:3000');
                          });