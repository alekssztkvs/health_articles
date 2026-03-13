var xhr = new XMLHttpRequest();
var url = './health_article.json';
xhr.open('GET', url, true);
xhr.responseType = 'json';

xhr.onload = function () {
var articles = xhr.response.articles;
var articlesDiv = document.getElementById('articles');

articles.forEach(function (article) {
    var articleDiv = document.createElement('div');
    articleDiv.classList.add('article');
    
    var title = document.createElement('h2');
    title.textContent = article.title;

    var description = document.createElement('p');
    description.textContent = article.description;

    var waysHeader = document.createElement('h3');
    waysHeader.textContent = 'Ways to achieve';

    var waysList = document.createElement('ul');
    article.ways_to_achieve.forEach(function(way) {
        var listItem = document.createElement('li');
        listItem.textContent = way;
        waysList.appendChild(listItem);
    });

    var benefitsHeader = document.createElement('h3');
    benefitsHeader.textContent = 'Benefits';

    var benefitsList = document.createElement('ul');
    article.benefits.forEach(function(benefit) {
        var listItem = document.createElement('li');
        listItem.textContent = benefit;
        benefitsList.appendChild(listItem);
    });

    articleDiv.appendChild(title);
    articleDiv.appendChild(description);
    articleDiv.appendChild(waysHeader);
    articleDiv.appendChild(waysList);
    articleDiv.appendChild(benefitsHeader);
    articleDiv.appendChild(benefitsList);

    articlesDiv.appendChild(articleDiv);

});

}

xhr.send();


var xhr_2 = new XMLHttpRequest();
var url_2 = './news.json';

xhr_2.open('GET', url_2, true);
xhr_2.responseType = 'json';

xhr_2.onload = function() {

    var news_articles = xhr_2.response.news;
    var news = document.getElementById('news');

    news_articles.forEach(function (article) {
        var newsDiv = document.createElement('div');
        newsDiv.classList.add('news');

        var title = document.createElement('h2');
        title.textContent = article.title;

        var description = document.createElement('p');
        description.textContent = article.description;

        var category = document.createElement('h3');
        category.textContent = article.category;

        var tagsList = document.createElement('ul');
        article.tags.forEach(function (tag) {
            var tagItem = document.createElement('li');
            tagItem.textContent = tag;
            tagsList.appendChild(tagItem);
        });

        newsDiv.appendChild(title);
        newsDiv.appendChild(description);
        newsDiv.appendChild(category);
        newsDiv.appendChild(tagsList);

        news.appendChild(newsDiv);
    });
    
}

xhr_2.send();