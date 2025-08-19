import express from 'express';
import bodyParser from "body-parser";


const app = express();
const port = 3000;
var listPosts = [
    {
        title: "criar post",
        text: `
1. Acesse a página inicial do blog.
2. Preencha os campos do formulário:
   - Título: digite o nome do seu post.
   - Texto: digite o conteúdo que deseja publicar.
3. Clique no botão “Postar”.
4. O post será adicionado à lista e poderá ser visualizado individualmente.
`
    },
    {
        title: "editar post",
        text: `
1. Vá até a lista de posts publicados.
2. Clique no botão “Editar” ao lado do post desejado.
3. No formulário de edição, você pode:
   - Alterar o título do post.
   - Alterar o conteúdo.
4. Após as alterações, clique em “Salvar”.
5. O post será atualizado com as novas informações.
`
    },
    {
        title: "excluir post",
        text: `
1. Acesse a página de posts publicados.
2. Encontre o post que deseja excluir.
3. Clique no botão “Excluir” (ícone de lixeira).
4. O post será removido permanentemente da lista.
`
    }
];


app.use(express.static("public"))
app.use(bodyParser.urlencoded({ extended: true }))

app.get("/", (req, res) => {
    res.render('index.ejs', { list: listPosts })
})

app.post("/submit", (req, res) => {
    if (req.body.text && req.body.title) {
        listPosts.push(req.body)
    }
    res.redirect('/')
})

app.get("/published", (req, res) => {
    res.render('published.ejs', { post: listPosts })
})


app.post("/delete", (req, res, next) => {
    removerItem(req.body.index)
    res.redirect('/published')

})

app.post("/", (req, res) => {
    var toEdit = {}
    var toEditIndex = ''
    listPosts.map((item, index) => {
        if (index == req.body.index) {
            toEdit = item
            toEditIndex = index
        }
    })
    res.render('edit.ejs', {
        title: toEdit.title,
        text: toEdit.text,
        index: toEditIndex
    })

})

app.post("/edit", (req, res) => {
    res.redirect('/')
    modifica(req.body)
})


app.get('/post/:id', (req, res) => {
    const id = req.params.id


    listPosts.map((item, index) => {
        if (item.title == id) {
            res.render('post.ejs', {
                title: item.title,
                text: item.text,
                index: index
            })
        }
    })

})

app.listen(port, () => {
    console.log("server is running on " + port)
})


function removerItem(id) {
    listPosts.splice(id, 1);
}

function modifica(content) {
    listPosts.map((item, index) => {
        if (content.index == index) {
            item.title = content.title
            item.text = content.text
        }
    })
}
