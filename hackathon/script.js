let playlists = [
    {id: "S001", title: "Shape of You", artist: "Ed Sheeran", genre: "Pop", duration:226},
    {id: "S002", title: "See You Again", artist: "Wiz Khalifa", genre: "Rap", duration: 463},
    {id: "S003", title: "Happy Birthday", artist: "James Edison", genre: "Ballad", duration: 168},
    {id: "S004", title: "Vet", artist: "Emily Fraze", genre: "Rock", duration: 345},
    {id: "S005", title: "Forever", artist: "Join Navie", genre: "Electronic", duration: 235}
];

const displayMenu = () => {
    return +prompt(`
        === Quản lý playlist nhạc yêu thích ===
    1, Thêm bài hát 
    2, Xóa bài hát 
    3, Hiển thị danh sách playlist rõ ràng
    4, Cập nhật duration hoặc genre 
    5, Tìm kiếm theo title hoặc artist
    6, Lọc theo genre 
    7, Tính tổng thời lượng 
    8, Sắp xếp theo thời lượng (tăng/giảm)
    9, Xác định trend nhạc
    0, Thoát chương trình
        
     Mời nhập các chức năng:
`)
}; 

const addPlayList = (listMusic) => {
    let validGenre = [ "Pop", "Rap", "Ballad", "Rock", "Electronic", "Indie"];
    let newId = +prompt("Mời nhập ID:");

    let exisId = listMusic.find((music) => {
        return music.id.toLowerCase().trim() === newId.toLowerCase().trim();
    });
    if (exisId) {
        alert(`ID đã tồn tại, vui lòng chọn ID khác.`)
    }

    let newTitle = prompt("Mời nhập tên bài hát:");


    let newArtist = prompt(`Mời nhập tên nghệ sĩ:`);
    
    let newGenre = prompt(`Mời nhập những thể loại ${validGenre.join(`, `)}: `);

    let newDuration = +prompt(`Mời nhập thời lượng bài hát:`);
    let newPlayList = {
        id: newId,
        title: newTitle,
        artist: newArtist,
        genre: newGenre,
        duration: newDuration,
    }
    listMusic.push(newPlayList);
    alert(`Đã thêm thành công bài hát ${newTitle}`);
};

const deletePlayList = (titleMusic, listMusic) => {
    let index = listMusic.findIndex((music) => {
        return music.title.toLowerCase().trim() === titleMusic.toLowerCase().trim(); 
    });
    if (index === -1) {
        alert(`Bài hát ${titleMusic} không có trong playlist.`);
    } else {
        let confirm = prompt(`Bạn có muốn xóa bài hát này không(yes/no):`);
        if (confirm && confirm.trim().toLowerCase() === "yes") {
            listMusic.splice(index, 1);
            alert(`Đã xóa bài hát ${titleMusic} thành công!`)
        } else {
            alert(`Đã hủy thao tác xóa`)
        }
    }
};

const displayPlayList = (listMusic) => {
    let result = [];
    listMusic.forEach((music) => {
        alert(`id: ${music.id} | title: ${music.title} | artist: ${music.artist} | genre: ${music.genre} | duration: ${music.duration}`);
    });
    result.push(listMusic);
};


const seachPlayList = (listMusic) => {
    let searchMusic = prompt(`Tìm kiếm bài hát theo (title/ artist):`);
    if (searchMusic.toLowerCase().trim() === "title") {
    const findTitle = (titleMusic, listMusic) => {let findByTitle = listMusic.find((music) => {
            return music.title.toLowerCase() === titleMusic.toLowerCase().trim();
        });
        if (findByTitle === undefined) {
            alert(`Không tìm thấy bài hát nào có tiêu đề ${titleMusic}.`);
        } else {
            alert(`Bài hát tìm thấy: ${findByTitle.title} - ${findByTitle.artist}, Thể loại: ${findByTitle.genre}, Thời lượng: ${findByTitle.duration} giây`);
        }}
    } else if (searchMusic.toLowerCase().trim() === "artist") {
    let findByArtist = listMusic.filter((music) => {
            return music.artist.toLowerCase() === titleMusic.toLowerCase().trim();
        });
        if (findByArtist === undefined) {
            alert(`Không có bài hát nào của nghệ sĩ ${titleMusic}.`);
        } else {
            alert(`Bài hát tìm thấy: ${findByTitle.title} - ${findByTitle.artist}, Thể loại: ${findByTitle.genre}, Thời lượng: ${findByTitle.duration} giây`);
        }    
    } else {
        alert(`Không hợp lệ! Vui lòng chọn (title/ artist)`);
    }
}; 

const totalPlayList = (listMusic) => {
    let totalMusic = listMusic.reduce((total, music) => {
        return (total + music.duration);
    }, 0);

    const message = `Tổng thời lượng playlist: ${totalMusic}`;
    alert(message);
};

const sortPlayList = (listMusic) => {
    let order = prompt("Sắp xếp theo thứ tự (asc / desc):");
    if (!order || (order.trim().toLowerCase() !== "asc" && order.trim().toLowerCase() !== "desc")) {
        alert("Lựa chọn không hợp lệ. Vui lòng nhập asc hoặc desc.");
        return;
    }
    order = order.trim().toLowerCase();

    let sortedList = [...playlists].sort((a, b) => {
        return order === "asc" ? a.duration - b.duration : b.duration - a.duration;
    });

    let result = `Danh sách (${order === "asc" ? "tăng dần" : "giảm dần"} theo thời lượng):\n`;
    sortedList.forEach((music) => {
        result += `id: ${music.id} | title: ${music.title} | artist: ${music.artist} | genre: ${music.genre} | duration: ${music.duration} \n\n`
    });
    alert(result);  
};

let choice;
let running = true;

while(running) {
    choice = displayMenu();
        switch(choice) {
        case 1:
            addPlayList(playlists);
            break;
        case 2: 
            let deleteTitle = prompt(`Mời nhập tên bài hát muốn xóa:`);
            deletePlayList(deleteTitle, playlists);
            break;
        case 3:
            displayPlayList(playlists);
            break;
        case 4:
            break;
        case 5: 
            seachPlayList(playlists);
            break;
        case 6:
            break;
        case 7:
            totalPlayList(playlists);
            break;
        case 8:
            sortPlayList(playlists);
            break;
        case 9:
            break;
        case 0:
            alert("Cảm ơn bạn đã sử dụng quản lý playlist nhạc yêu thích! Hẹn gặp lại!");
            running = false;
            break;
        default:
            alert("Lựa chọn không hợp lệ! Vui lòng nhập số từ 0 đến 9.");
            break;
    }
}

















































